/* ———— Recording mode: Home Axion hold ————
   Only for screen recording, off for visitors. Turned on by a temporary line in
   Home Page Settings → Inside <head>: window.OM_REC = true
   When the full-width Axion block reaches the top of the screen, the top part of the page
   (.resource-wrapper — the Axion itself is the Flip target in the first section, so the whole
   wrapper is pinned, not only the big box) stays in place for HOLD of scroll, then goes on
   (GSAP ScrollTrigger pin). */
const HOLD = '+=50%';   // how long it holds: half a screen of scroll

export function initRecHold(scope) {
  if (window.OM_REC !== true) return;
  const wrappers = scope.querySelectorAll("[data-flip-element='wrapper']");
  const pinEl = scope.querySelector('.resource-wrapper');
  if (wrappers.length < 2 || !pinEl) return;
  const bigBox = wrappers[wrappers.length - 1];

  const st = ScrollTrigger.create({
    trigger: bigBox,
    /* Block top at the screen top. If the block is taller than the screen, Flip ends at
       'center center' (later) — hold from there, so the block has finished growing */
    start: function() { return bigBox.offsetHeight > window.innerHeight ? 'center center' : 'top top'; },
    end: HOLD,
    pin: pinEl,
    invalidateOnRefresh: true,
  });

  /* Triggers below the pin were created before it — re-order and re-measure them
     with the added hold space (GSAP docs: ScrollTrigger.sort) */
  ScrollTrigger.sort();
  ScrollTrigger.refresh();

  return function() { st.kill(); };
}
