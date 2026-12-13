import { escape } from '../casefile/paper.js';
import { fitClippings } from './press.js';

// Lifting an article: the page darkens, the article rises from its place as a
// cutting, and the reports it can be filed with wait alongside. Drag the cutting
// onto a report, or tap the report, to attach it. The overlay lives outside the
// app so a re-render underneath cannot remove it mid-gesture.

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOLD_MS = 220;   // a touch must rest this long to pick the cutting up rather than scroll
const SLOP = 7;        // pixels a mouse must travel before a press becomes a drag

export function liftArticle({source, html, label, reports, onClip}) {
  const overlay = document.createElement('div');
  overlay.className = 'lift-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Clipping · ' + label);
  const row = r => `<li><button type="button" class="lift-report ${r.state}" data-report="${escape(r.id)}" ${r.state==='open' ? '' : 'aria-disabled="true"'}>
      <b>${escape(r.id)}</b><span>${escape(r.title)}</span><small>${escape(r.note)}</small></button></li>`;
  overlay.innerHTML = `<div class="lift-backdrop"></div>
    <div class="lift-stage">
      <div class="lift-table"><div class="lift-holder">${html}</div></div>
      <aside class="lift-reports" aria-label="Reports">
        <h2>Attach to a report</h2>
        <p>Drag the cutting onto a report, or choose one.</p>
        ${reports.length ? `<ul>${reports.map(row).join('')}</ul>` : '<p>No report is open for clippings.</p>'}
        <button type="button" class="lift-close">Put it back</button>
      </aside>
    </div>`;
  document.body.append(overlay);
  document.documentElement.classList.add('lifting');

  const cut = overlay.querySelector('.clipping');
  const holder = overlay.querySelector('.lift-holder');
  const table = overlay.querySelector('.lift-table');
  // Size the cutting for reading: about its width on a 1100px page, never wider than the table.
  const columns = Number(cut.style.getPropertyValue('--columns'));
  const span = Number(cut.style.getPropertyValue('--span'));
  holder.style.width = Math.min(table.clientWidth - 24, 1100*span/columns, 720) + 'px';
  fitClippings(holder);

  const tilt = 'rotate(-1.2deg)';
  const from = source.getBoundingClientRect();
  const to = holder.getBoundingClientRect();
  const fromPlace = () => {
    const now = holder.getBoundingClientRect();
    const r = source.isConnected ? source.getBoundingClientRect() : from;
    return `translate(${r.left - now.left}px,${r.top - now.top}px) scale(${r.width / now.width})`;
  };
  if (!still()) {
    overlay.querySelector('.lift-backdrop').animate([{opacity:0},{opacity:1}], {duration:220, easing:'ease-out'});
    overlay.querySelector('.lift-reports').animate([{opacity:0, transform:'translateY(12px)'},{opacity:1, transform:'none'}], {duration:260, delay:120, easing:'ease-out', fill:'backwards'});
    holder.animate([
      {transform:`translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width})`},
      {transform:tilt},
    ], {duration:320, easing:'cubic-bezier(.2,.8,.3,1.1)'});
  }
  holder.style.transform = tilt;

  let closed = false;
  function finish() {
    if (closed) return;
    closed = true;
    overlay.remove();
    document.documentElement.classList.remove('lifting');
    removeEventListener('keydown', key);
  }
  function close() {
    if (closed) return;
    if (still()) { finish(); source.focus?.({preventScroll:true}); return; }
    overlay.querySelector('.lift-backdrop').animate([{opacity:1},{opacity:0}], {duration:200, fill:'forwards'});
    overlay.querySelector('.lift-reports').animate([{opacity:1},{opacity:0}], {duration:120, fill:'forwards'});
    holder.animate([{transform:holder.style.transform}, {transform:fromPlace()}], {duration:240, easing:'ease-in', fill:'forwards'})
      .finished.then(() => { finish(); source.focus?.({preventScroll:true}); });
  }
  // The cutting flies into the report it was given to, then the overlay closes.
  function attach(button) {
    if (button.classList.contains('open') === false || closed) {
      button.animate?.([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}], {duration:220});
      settle();
      return;
    }
    const id = button.dataset.report;
    const target = button.getBoundingClientRect();
    // Measure the cutting where it lies untransformed: the landing transform replaces the current one.
    const current = holder.style.transform;
    holder.style.transform = 'none';
    const now = holder.getBoundingClientRect();
    holder.style.transform = current;
    const land = `translate(${target.left + target.width/2 - now.left - now.width/2}px,${target.top + target.height/2 - now.top - now.height/2}px) scale(.08) rotate(-8deg)`;
    const done = () => { finish(); onClip(id); };
    if (still()) return done();
    button.classList.add('receiving');
    overlay.querySelector('.lift-backdrop').animate([{opacity:1},{opacity:0}], {duration:300, delay:120, fill:'forwards'});
    holder.animate([{transform:holder.style.transform, opacity:1}, {transform:land, opacity:.4}], {duration:300, easing:'ease-in', fill:'forwards'})
      .finished.then(done);
  }
  function settle() {
    if (still()) { holder.style.transform = tilt; return; }
    holder.animate([{transform:holder.style.transform}, {transform:tilt}], {duration:220, easing:'cubic-bezier(.2,.8,.3,1.2)'});
    holder.style.transform = tilt;
  }

  // Dragging. The cutting follows the pointer at reduced size so the reports stay visible.
  let press = null;
  let over = null;
  const targetAt = (x, y) => {
    holder.style.pointerEvents = 'none';
    const hit = document.elementFromPoint(x, y)?.closest('.lift-report');
    holder.style.pointerEvents = '';
    return hit;
  };
  function pickUp() {
    press.dragging = true;
    holder.classList.add('dragging');
    overlay.classList.add('dragging');
    holder.setPointerCapture(press.pointer);
  }
  function move(event) {
    if (!press || event.pointerId !== press.pointer) return;
    const dx = event.clientX - press.x, dy = event.clientY - press.y;
    if (!press.dragging) {
      if (Math.hypot(dx, dy) < SLOP) return;
      if (press.touch) { clearTimeout(press.timer); press = null; return; }  // a swipe scrolls
      pickUp();
    }
    // Shrink about the point that was grabbed so it stays under the finger.
    holder.style.transformOrigin = `${press.ox}px ${press.oy}px`;
    holder.style.transform = `translate(${dx}px,${dy}px) scale(.55) rotate(-3deg)`;
    const hit = targetAt(event.clientX, event.clientY);
    if (hit !== over) {
      over?.classList.remove('over');
      over = hit;
      over?.classList.add('over');
    }
  }
  function release(event) {
    if (!press || event.pointerId !== press.pointer) return;
    clearTimeout(press.timer);
    const dragging = press.dragging;
    press = null;
    holder.classList.remove('dragging');
    overlay.classList.remove('dragging');
    if (!dragging) return;
    const target = over;
    over?.classList.remove('over');
    over = null;
    if (target) {
      // Land from where it was dropped, at full size about the centre again.
      const r = holder.getBoundingClientRect();
      holder.style.transformOrigin = '';
      holder.style.transform = 'none';
      const base = holder.getBoundingClientRect();
      holder.style.transform = `translate(${r.left + r.width/2 - base.left - base.width/2}px,${r.top + r.height/2 - base.top - base.height/2}px) scale(.55) rotate(-3deg)`;
      attach(target);
    } else {
      holder.style.transformOrigin = '';
      settle();
    }
  }
  holder.addEventListener('pointerdown', event => {
    if (event.button > 0) return;
    const r = holder.getBoundingClientRect();
    press = {pointer:event.pointerId, x:event.clientX, y:event.clientY, ox:event.clientX - r.left, oy:event.clientY - r.top,
      touch:event.pointerType === 'touch', dragging:false};
    if (press.touch) press.timer = setTimeout(() => {
      if (!press) return;
      pickUp();
      holder.style.transform = `scale(.97) ${tilt}`;
      navigator.vibrate?.(8);
    }, HOLD_MS);
  });
  holder.addEventListener('pointermove', move);
  holder.addEventListener('pointerup', release);
  holder.addEventListener('pointercancel', event => { if (press && !press.dragging) { clearTimeout(press.timer); press = null; } else release(event); });
  // Once picked up, a touch drag must not scroll the table underneath.
  holder.addEventListener('touchmove', event => { if (press?.dragging) event.preventDefault(); }, {passive:false});
  holder.addEventListener('contextmenu', event => event.preventDefault());

  overlay.addEventListener('click', event => {
    const button = event.target.closest('.lift-report');
    if (button) return attach(button);
    if (event.target.closest('.lift-close') || event.target === overlay.querySelector('.lift-backdrop') ||
        event.target === table || event.target === overlay.querySelector('.lift-stage')) close();
  });
  // Esc puts it back; Tab stays within the dialog.
  function key(event) {
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key !== 'Tab') return;
    const stops = [...overlay.querySelectorAll('button')];
    const i = stops.indexOf(document.activeElement);
    if (event.shiftKey ? i <= 0 : i === stops.length - 1) {
      event.preventDefault();
      stops.at(event.shiftKey ? -1 : 0).focus();
    }
  }
  addEventListener('keydown', key);
  (overlay.querySelector('.lift-report.open') ?? overlay.querySelector('.lift-close')).focus({preventScroll:true});
  return {close};
}
