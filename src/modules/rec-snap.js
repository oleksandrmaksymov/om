import { lenis } from '../core/setup.js';
import { loadScript } from '../core/load-script.js';

/* ———— Recording mode: Home Axion snap ————
   Only for screen recording, off for visitors. Turned on by a temporary line in
   Home Page Settings → Inside <head>: window.OM_REC = true
   When the scroll stops near the moment the full-width Axion block reaches the top
   of the screen, the page eases exactly to it (official Lenis Snap, type 'proximity').
   The next scroll goes on as usual — nothing is pinned or locked. */
const SNAP_SRC = 'https://cdn.jsdelivr.net/npm/lenis@1.3.26/dist/lenis-snap.min.js';

export function initRecSnap(scope) {
  if (window.OM_REC !== true) return;
  const wrappers = scope.querySelectorAll("[data-flip-element='wrapper']");
  if (wrappers.length < 2) return;
  const bigBox = wrappers[wrappers.length - 1];

  let snap = null;
  let dead = false;
  loadScript(SNAP_SRC).then(function() {
    if (dead || !window.Snap) return;
    snap = new window.Snap(lenis, {
      type: 'proximity',
      distanceThreshold: '30%',   // snaps only if the scroll stopped within 30% of the screen height from it
      debounce: 250,              // how long after the scroll stops it eases in
      duration: 0.9,
    });
    snap.addElement(bigBox, { align: 'start' });
  }).catch(function() {});

  return function() {
    dead = true;
    if (snap) snap.destroy();
    snap = null;
  };
}
