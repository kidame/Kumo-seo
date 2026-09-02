/* thread-loader.js - load the KUMO thread after first paint (perf-safe).
   Triggers on browser idle (fallback 800ms) OR first scroll, whichever comes first,
   always after the `load` event so it never competes with the critical render.
   Reduced-motion users still get the thread (thread-lite.js renders it static & calm). */
(function () {
  if (document.querySelector('script[data-kumo-thread-lite]')) return;
  var loaded = false;

  function loadThread() {
    if (loaded) return;
    loaded = true;
    window.removeEventListener('scroll', loadThread);
    var script = document.createElement('script');
    script.src = '/assets/thread-lite.js';
    script.defer = true;
    script.dataset.kumoThreadLite = 'true';
    document.head.appendChild(script);
  }

  function arm() {
    // First user scroll loads immediately.
    window.addEventListener('scroll', loadThread, { passive: true, once: true });
    // Otherwise load as soon as the browser is idle (hard cap ~1.2s).
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadThread, { timeout: 1200 });
    } else {
      window.setTimeout(loadThread, 800);
    }
  }

  if (document.readyState === 'complete') arm();
  else window.addEventListener('load', arm, { once: true });
})();
