export function element(tag, cls, text) {
  const el = document.createElement(tag);
  el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}
export const stamp = text => element('span', 'stamp', text);
export const mark = (el, name) => { if (el) el.dataset.object = name; };
export const typed = text => element('span','typescript',text);

export function seedOf(key) {
  let n = 5381;
  for (const c of key) n = (Math.imul(n,33) ^ c.charCodeAt(0)) >>> 0;
  return n;
}

// Keep the underlying text and its line breaks. Only occasional strikes vary.
export function typePapers(root) {
  const nodes = root.querySelectorAll('.typescript, dd, td, .report-row-main > strong, .agent-file-link, .docket-cell b, .panel-body > p, .register-leaf .report-row small, .agent-row-main > small, .station-settings p, .file-heading h1');
  for (const el of nodes) {
    if (el.querySelector('*') || el.closest('button, .message-tape, [data-object="notebook"], [data-object="manual-page"]')) continue;
    const text = el.textContent;
    if (!text.trim()) continue;
    let seed = seedOf((el.closest('[data-ref]')?.dataset.ref || el.closest('[data-object]')?.dataset.object || '') + text);
    const chunks = document.createDocumentFragment();
    let plain = '';
    for (const c of text) {
      seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
      if (/\s/.test(c) || seed % 8 > 1) { plain += c; continue; }
      chunks.append(plain, element('i','type-strike strike-'+(seed >>> 8) % 4,c));
      plain = '';
    }
    chunks.append(plain);
    // A link may be a flex container. Give all ribbon strikes one inline
    // formatting context so its anonymous text runs cannot wrap independently.
    const run = element('span','ribbon-run');
    run.append(chunks);
    el.replaceChildren(run);
    el.classList.add('typewritten');
    el.style.setProperty('--ribbon-x',(seed % 127)+'px');
  }
}
