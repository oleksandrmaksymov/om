/* ======================================================
   TEMPORARY DIAGNOSTIC — remove after the Viewport transition bug is found.
   On only with ?debug=scroll in the URL; nothing runs for visitors.
   Shows on screen what moves the page: scroll position (window / Lenis),
   Lenis state, who calls window.scrollTo, resize, clicks, Barba hooks.
   ====================================================== */
export function initDebugScroll(lenis) {
  if (new URLSearchParams(location.search).get('debug') !== 'scroll') return;

  const t0 = performance.now();
  const ms = () => Math.round(performance.now() - t0);
  const log = [];
  const add = (s) => { log.push(ms() + ' ' + s); if (log.length > 14) log.shift(); };

  /* who scrolls the window from script (Lenis itself, resetPage, or something else) */
  let jsScrolls = 0, lastJs = '-';
  ['scrollTo', 'scroll'].forEach(function(name) {
    const orig = window[name].bind(window);
    window[name] = function(a, b) {
      const args = arguments;   // pass the call on exactly as made (object or x,y form)
      const y = typeof a === 'object' && a ? a.top : b;
      jsScrolls++;
      const stack = (new Error().stack || '').split('\n')[2] || '';
      const from = /lenis/i.test(stack) ? 'lenis' : (stack.match(/app\.js[^)]*/) || ['other'])[0].slice(-14);
      lastJs = (y == null ? '-' : Math.round(y)) + ' (' + from + ')';
      if (from !== 'lenis') add('JS ' + name + ' → ' + (y == null ? '-' : Math.round(y)) + ' ' + from + ' | ' + stack.trim().slice(0, 60));
      return orig.apply(window, args);
    };
  });

  let lastY = scrollY;
  window.addEventListener('scroll', function() {
    const y = Math.round(scrollY);
    if (Math.abs(y - lastY) > 300) add('JUMP ' + Math.round(lastY) + ' → ' + y);
    lastY = y;
  }, { passive: true });
  window.addEventListener('resize', function() { add('resize ' + innerWidth + '×' + innerHeight); });
  document.addEventListener('click', function(e) {
    const a = e.target.closest('a');
    add('click ' + (a ? a.getAttribute('href') : e.target.tagName) + (e.isTrusted ? '' : ' (synthetic)'));
  }, true);
  ['wheel', 'keydown', 'touchstart'].forEach(function(type) {
    let last = 0;
    window.addEventListener(type, function() {
      if (performance.now() - last > 400) add(type);
      last = performance.now();
    }, { passive: true, capture: true });
  });
  ['before', 'beforeLeave', 'leave', 'afterLeave', 'beforeEnter', 'enter', 'afterEnter', 'after'].forEach(function(h) {
    barba.hooks[h](function() { add('barba ' + h + ' y=' + Math.round(scrollY)); });
  });

  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483647;pointer-events:none;' +
    'font:12px/1.35 ui-monospace,Menlo,monospace;color:#0f0;background:rgba(0,0,0,.85);padding:8px 10px;' +
    'white-space:pre;max-width:560px';
  document.documentElement.appendChild(box);

  (function tick() {
    const html = document.documentElement;
    box.textContent =
      't ' + ms() + '   window y ' + Math.round(scrollY) + '   scrollingElement ' + Math.round(document.scrollingElement.scrollTop) + '\n' +
      'lenis scroll ' + Math.round(lenis.scroll) + '  target ' + Math.round(lenis.targetScroll) +
      '  ' + (lenis.isStopped ? 'STOPPED' : 'running') + '  ' + (lenis.isScrolling || 'idle') + '\n' +
      'html overflow ' + getComputedStyle(html).overflowY + '  class ' + html.className.replace(/w-mod-\S+\s?/g, '') + '\n' +
      'viewport ' + innerWidth + '×' + innerHeight + '  dpr ' + devicePixelRatio + '  js scrollTo ×' + jsScrolls + ' last ' + lastJs + '\n' +
      '— events —\n' + log.join('\n');
    requestAnimationFrame(tick);
  })();
}
