import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './page-scroll.css';

// A separate bundle keeps page navigation independent of form delivery.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector<HTMLElement>('.site-header');
const dialog = document.getElementById('lightbox-modal');
let scroller: Lenis | undefined;
let navigation = 0;

function headerOffset() {
  const overlaysContent = header && /^(sticky|fixed)$/.test(getComputedStyle(header).position);
  return (overlaysContent ? header.getBoundingClientRect().height : 0) + 12;
}

function updateOffset() {
  document.documentElement.style.setProperty('--header-offset', `${headerOffset()}px`);
}
updateOffset();
if (header && 'ResizeObserver' in window) new ResizeObserver(updateOffset).observe(header);

try {
  scroller = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    wheelMultiplier: 1,
    smoothWheel: true,
    smoothKeyboard: false,
    syncTouch: false,
    respectReducedMotion: true,
    anchors: false, // One navigation handler below also manages focus and header offsets.
    prevent: (node) => node instanceof HTMLElement &&
      (node.hasAttribute('data-lenis-prevent') ||
       node.matches('input, textarea, select, [contenteditable="true"]'))
  });
} catch {
  // Native scrolling and the anchor handler remain usable if enhancement fails.
  document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
}

function syncDialog() {
  if (dialog && !dialog.hidden) scroller?.stop();
  else scroller?.start();
}
if (dialog) {
  new MutationObserver(syncDialog).observe(dialog, { attributes: true, attributeFilter: ['hidden'] });
  syncDialog();
}

// An interrupted CTA must not steal focus after the visitor starts another action.
for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
  window.addEventListener(event, () => { navigation += 1; }, { passive: true, capture: true });
}
window.addEventListener('keydown', (event) => {
  if (!['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) return;
  if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  // Let the browser apply its keyboard step without a previous animation
  // writing its old position back on the next frame.
  scroller?.reset();
}, { capture: true });

function scrollToTarget(target: HTMLElement, complete?: () => void) {
  const id = ++navigation;
  const done = () => { if (navigation === id) complete?.(); };
  // Pass a numeric position: Lenis also reads CSS scroll-padding/margin for
  // element targets, which would count the navigation clearance twice.
  const top = Math.max(0, Math.min(
    target.getBoundingClientRect().top + window.scrollY - headerOffset(),
    document.documentElement.scrollHeight - window.innerHeight
  ));
  if (scroller) {
    scroller.scrollTo(top, {
      immediate: reducedMotion.matches,
      onComplete: done
    });
    return;
  }
  window.scrollTo({ top, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  if (reducedMotion.matches) { done(); return; }
  const start = performance.now();
  function finishNative() {
    if (navigation !== id) return;
    if (Math.abs(window.scrollY - top) < 2) { done(); return; }
    if (performance.now() - start < 1800) requestAnimationFrame(finishNative);
  }
  requestAnimationFrame(finishNative);
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  let id: string;
  try { id = decodeURIComponent(link.hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  scrollToTarget(target, () => {
    if (id === 'form-top') {
      const input = target.querySelector<HTMLElement>('input[name="fullName"], select, input:not([name="company_fax_hp"])');
      input?.focus({ preventScroll: true });
    } else if (target.hasAttribute('tabindex')) {
      target.focus({ preventScroll: true });
    }
  });
});

// Keep browser back/forward restoration native and synchronize the smoother to it.
window.addEventListener('pageshow', () => { scroller?.reset(); scroller?.resize(); });
window.addEventListener('pagehide', () => { navigation += 1; scroller?.reset(); });
