// Browser harness. Take the source snapshot before decoration, independently
// of the text and layout that Chromium subsequently renders.
window.paperSources = new WeakMap();
const replaceChildren = Element.prototype.replaceChildren;
Element.prototype.replaceChildren = function (...children) {
  if (children[0]?.classList?.contains('ribbon-run')) paperSources.set(this, this.textContent);
  return replaceChildren.apply(this, children);
};
window.checkStationLayout = () => {
  const issues = [];
  const visible = el => el.checkVisibility() && el.getBoundingClientRect().height > 0;
  if (document.documentElement.scrollWidth > innerWidth) issues.push('Horizontal overflow');
  for (const el of document.querySelectorAll('a,button,summary,label:has(input)')) {
    if (!visible(el) || el.matches('.skip-link') || el.closest('.sr-only')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 43.99 || rect.height < 43.99 || rect.left < -.5 || rect.right > innerWidth+.5)
      issues.push(['Target bounds',el.textContent,rect.toJSON()]);
    if (el.closest('.decision-form') && !el.closest('fieldset:disabled')) {
      const hit = document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
      if (rect.bottom > innerHeight || !el.contains(hit))
        issues.push(['Decision outside usable sheet',el.textContent]);
    }
  }
  for (const el of document.querySelectorAll('.typewritten')) {
    const source = paperSources.get(el);
    if (el.textContent !== source || (visible(el) && el.innerText !== source))
      issues.push(['Ribbon transcription',source,el.innerText]);
    // Point shifts from individual strikes are intentional. Compare the tops
    // of native character ranges to catch words broken across flex items.
    if (!visible(el)) continue;
    const walker = document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    let previousTop;
    const range = document.createRange();
    while (walker.nextNode()) {
      const node = walker.currentNode;
      for (const match of node.data.matchAll(/\s+|\S+/g)) {
        if (!match[0].trim()) { previousTop = undefined; continue; }
        range.setStart(node,match.index);
        range.setEnd(node,match.index+match[0].length);
        const boxes = [...range.getClientRects()].filter(r => r.width);
        for (const box of boxes) {
          if (previousTop !== undefined && Math.abs(box.top-previousTop)>4)
            issues.push(['Broken word',source,match[0]]);
          previousTop = box.top;
        }
      }
    }
  }
  const strip = document.querySelector('.station-strip');
  if (strip && visible(strip)) {
    const centers = [...strip.children].map(el => {
      const rect = el.getBoundingClientRect();
      return rect.y + rect.height / 2;
    });
    if (Math.max(...centers)-Math.min(...centers)>1) issues.push('Docket alignment');
  }
  return issues;
};

// A sticky running head shares the same top boundary as the leaf beneath the tabs.
window.checkSheetHeader = sheet => {
  const heading = sheet.querySelector('.paper-head h2');
  const rule = document.querySelector('.enclosure-tabs').getBoundingClientRect().bottom;
  const original = sheet.scrollTop;
  const issues = [];
  const max = sheet.scrollHeight-sheet.clientHeight;
  for (const top of new Set([0,Math.min(1,max),Math.floor(max/2),max])) {
    sheet.scrollTop=top;
    const rect=heading.getBoundingClientRect();
    const hit=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
    if (rect.top<rule-.5 || !heading.contains(hit)) issues.push(['Obscured sheet header',sheet.id,top,rect.top,rule]);
  }
  sheet.scrollTop=original;
  return issues;
};

// Each enclosure and its verso must undergo the rendered-text check while
// visible, including documents in the retired and settled jackets.
window.checkReportLeaves = () => {
  const last = document.querySelector('.enclosure-choices button:last-child');
  const seen = new Set();
  const unread = new Set(document.querySelectorAll('.registry-paper .typewritten'));
  if (!unread.size) return [['No typed fields in report']];
  const cover = document.querySelector('.action-tab');
  cover.click();
  let problems;
  do {
    const sheet = document.querySelector('.registry-paper:not([hidden])');
    problems = checkStationLayout().map(issue => [sheet.dataset.key,sheet.dataset.face,issue]);
    problems.push(...checkSheetHeader(sheet));
    for (const field of sheet.querySelectorAll('.typewritten')) {
      if (field.checkVisibility()) unread.delete(field);
    }
    const face = sheet.id+'/'+sheet.dataset.face;
    if (seen.has(face)) problems.push(['Turn stalled',face]);
    seen.add(face);
    if (problems.length || (last.getAttribute('aria-controls') === sheet.id &&
        sheet.dataset.face === sheet.dataset.faces)) break;
    cover.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
  } while (true);
  if (unread.size) problems.push(['Unseen typed fields', [...unread].map(el=>el.textContent)]);
  cover.click();
  return problems;
};
