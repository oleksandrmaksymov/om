/* ======================================================
   OLEKSANDR MAKSYMOV — SITE SCRIPTS (entry)
   Webflow Site Footer must load before this bundle:
   gsap, Flip, ScrollTrigger, SplitText, CustomEase, Lenis, Barba
   ====================================================== */
import { lenis } from './core/setup.js';
import { addCleanup, detachPage } from './core/lifecycle.js';
import { initMobileMenu, closeMobileMenu, closeMenuCurtain } from './global/mobile-menu.js';
import { initHeadingLinks } from './global/heading-links.js';
import { updateCurrentLinks } from './global/nav-current.js';
import { resetWebflow } from './global/webflow.js';
import { initCopyEmailClipboard } from './modules/copy-email.js';
import { initClock } from './modules/clock.js';
import { initPageContent, initPageLayout } from './pages.js';
import { initMaskTextScrollReveal } from './modules/split-text.js';
import barbaPrefetch from '@barba/prefetch';
/* Active page transition — swap the file to switch:
   './transitions/parallax.js', './transitions/curved-wipe.js' or './transitions/crossfade.js' */
import { runPageOnceAnimation, runPageLeaveAnimation, runPageEnterAnimation } from './transitions/parallax.js';

let destroyPrevPage = null;
let menuWasOpen = false;

/* New page back into normal flow, scroll to top */
function resetPage(container) {
  /* transform must not stay on the container — it would break position:fixed children (cursors) */
  gsap.set(container, { clearProps: 'position,top,left,right,transform' });
  window.scrollTo(0, 0);
  lenis.scrollTo(0, { immediate: true, force: true });
  lenis.resize();
  /* ScrollTrigger.refresh() is NOT called here — it runs once in afterEnter,
     after old triggers are killed (afterLeave) and new layout triggers are created
     (initPageLayout). Lenis is stopped, so no scroll events fire in between. */
}

/* Page change hooks — shared by the 'default' and 'self' transitions */
const pageTransition = {
  sync: true,

  /* Open mobile menu: links close now, the curtain stays up and closes
     in enter() together with the page (same timeline start, duration, ease) */
  beforeLeave(data) {
    menuWasOpen = closeMobileMenu({ keepCurtain: true });
    lenis.stop();
    if (!destroyPrevPage) destroyPrevPage = detachPage();
    /* Barba docs: the scroll is ours to reset on a page change. Done at the start (GSAP forum pattern):
       the old page is shifted by the scroll amount and the scroll goes to 0 at once — the old page no
       longer depends on the scroll, so nothing that scrolls the window mid-transition (e.g. the Viewport
       recorder's scrollTo(0)) moves it. Its scroll animations stop where they are first —
       ST.kill(false) doesn't revert them (GSAP docs), so Flip/Axion don't play back to the start. */
    ScrollTrigger.getAll().forEach(function(t) { t.kill(false); });
    gsap.set(data.current.container, { y: -window.scrollY });
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true, force: true });
  },

  beforeEnter(data) {
    if (!destroyPrevPage) destroyPrevPage = detachPage();
    /* New page sits on top of the current one while they cross-fade */
    gsap.set(data.next.container, { position: 'fixed', top: 0, left: 0, right: 0 });
    updateCurrentLinks();
    /* Content modules (no text — text waits for afterEnter when page is in normal flow) */
    initPageContent(data.next.container, false);
  },

  leave(data) {
    return runPageLeaveAnimation(data.current.container, data.next.container);
  },

  enter(data) {
    if (menuWasOpen) {
      closeMenuCurtain();
      menuWasOpen = false;
    }
    addCleanup(initMaskTextScrollReveal(data.next.container));
    return runPageEnterAnimation(data.next.container, resetPage);
  },

  afterLeave() {
    if (destroyPrevPage) {
      destroyPrevPage();
      destroyPrevPage = null;
    }
  },

  afterEnter(data) {
    resetWebflow(data);
    initPageLayout(data.next.container);
    lenis.start();
    ScrollTrigger.refresh();
  }
};

document.addEventListener('DOMContentLoaded', function() {
  /* Barba Prefetch (official plugin): when the browser is idle, the HTML of internal links that are
     on screen is fetched into Barba's cache (again after every page change) → a click starts the
     transition at once instead of waiting for the server. HTML only — images, videos and scripts of
     the next page still load with the page as before. Respects the 'prevent' rule below. */
  barba.use(barbaPrefetch);

  barba.init({
    preventRunning: true,
    timeout: 7000,
    /* Links with #hash to the current page keep native anchor behaviour
       (otherwise Barba would treat them as the 'self' transition) */
    prevent: function({ el }) {
      if (!el || !el.href) return false;
      const url = new URL(el.href, location.href);
      return !!url.hash && url.pathname === location.pathname;
    },
    transitions: [{
      name: 'default',
      ...pageTransition,

      once(data) {
        const nav = document.querySelector('[data-menu-status]');
        initMobileMenu();
        initHeadingLinks();
        if (nav) {
          initCopyEmailClipboard(nav);
          initClock(nav);
        }
        if (!document.querySelector('[data-load-wrap]')) sessionStorage.setItem('visited', '1');

        const next = data.next.container;
        const loaderTl = initPageContent(next, true);

        /* First load: page enters like in a transition. With the Home loader
           it starts when the loader background leaves, from the loader's height.
           Layout modules (pins, Flip) are created after the page has entered —
           same order as afterEnter, so ScrollTrigger's refresh on window load
           doesn't measure them in the middle of the entrance animation. */
        if (loaderTl) {
          /* Same first-load pattern as without the loader (bymonolog.com): the loader is held on its first
             frame (pause(0) renders it, so nothing of the page shows), starts two frames later, once the
             browser has painted and finished the initial work, and runs with GSAP lag smoothing on — if the
             browser stalls (scripts, WebGL set-up), the loader slows down instead of jumping ahead.
             lagSmoothing(0) is restored for Lenis after the page has entered. */
          loaderTl.pause(0);
          requestAnimationFrame(function() {
            requestAnimationFrame(function() {
              gsap.ticker.lagSmoothing(50, 17);
              loaderTl.play();
            });
          });
          loaderTl.call(function() {
            const loaderBg = document.querySelector('[data-load-bg]');
            addCleanup(initMaskTextScrollReveal(next));
            runPageOnceAnimation(next, function(container) {
              resetPage(container);
              initPageLayout(container);
              ScrollTrigger.refresh();
              /* next tick: the layout work above is smoothed too */
              gsap.delayedCall(0, function() {
                gsap.ticker.lagSmoothing(0);
                lenis.start();
              });
            }, loaderBg ? loaderBg.offsetHeight : undefined);
          }, null, 'hideContent');
        } else {
          lenis.stop();
          /* Same first-load pattern as bymonolog.com (Barba + GSAP + Lenis):
             wait two frames so the browser has painted and finished the initial
             work, run the intro with GSAP lag smoothing on (no jumps if the
             browser stalls), then restore lagSmoothing(0) for Lenis. Text is
             set up right before the intro, while the page is still in place. */
          requestAnimationFrame(function() {
            requestAnimationFrame(function() {
              gsap.ticker.lagSmoothing(50, 17);
              addCleanup(initMaskTextScrollReveal(next));
              runPageOnceAnimation(next, function(container) {
                resetPage(container);
                initPageLayout(container);
                ScrollTrigger.refresh();
                /* next tick: the layout work above is smoothed too */
                gsap.delayedCall(0, function() {
                  gsap.ticker.lagSmoothing(0);
                  lenis.start();
                });
              });
            });
          });
        }
      }
    }, {
      /* Link to the current page (menu, nav): Barba loads it again
         and plays the same transition (Barba docs: 'self' transition) */
      name: 'self',
      ...pageTransition,
    }]
  });

  /* bfcache: browser back/forward restores the page without DOMContentLoaded.
     ScrollTrigger positions may be stale — refresh them (GSAP docs). */
  window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
      ScrollTrigger.refresh();
    }
  });
});
