/* Page lifecycle: every page module returns a cleanup function */
export let pageCleanups = [];

/* true from the start of a page change (detachPage) until the old page is destroyed:
   layout code of the old page must not rebuild itself then (e.g. on a resize mid-transition) */
let leaving = false;
export function isPageLeaving() { return leaving; }
export function addCleanup(fn) {
  if (typeof fn === 'function') pageCleanups.push(fn);
}

/* Detach current page (cleanups + ScrollTriggers) → returns destroy() to run later */
export function detachPage() {
  const cleanups = pageCleanups;
  const triggers = ScrollTrigger.getAll();
  pageCleanups = [];
  leaving = true;
  return function destroy() {
    cleanups.forEach(function(fn) {
      try { fn(); } catch (e) { console.error(e); }
    });
    triggers.forEach(function(t) { t.kill(); });
    window._flipProgress = 0;
    leaving = false;
  };
}
