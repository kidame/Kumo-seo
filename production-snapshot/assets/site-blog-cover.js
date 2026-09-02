/* site-blog-cover.js - progressive article helpers */
(function () {
  var started = false;
  var progressFrame = 0;
  var tocReady = false;

  function runIdle(task, timeout) {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(task, { timeout: timeout || 1800 });
    } else {
      window.setTimeout(task, 0);
    }
  }

  function updateProgress() {
    progressFrame = 0;
    var bar = document.querySelector(".reading-progress > div");
    if (!bar) return;

    var doc = document.documentElement;
    var scrollTop = window.scrollY || doc.scrollTop || document.body.scrollTop || 0;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);
    var ratio = Math.min(1, Math.max(0, scrollTop / max));
    bar.style.width = ratio * 100 + "%";
  }

  function requestProgressUpdate() {
    if (progressFrame) return;
    progressFrame = window.requestAnimationFrame(updateProgress);
  }

  function setupToc() {
    if (tocReady || window.innerWidth < 1180 || !("IntersectionObserver" in window)) return;
    tocReady = true;

    var sections = document.querySelectorAll("[data-article-section]");
    var links = document.querySelectorAll(".article-toc a[data-toc-target]");
    if (!sections.length || !links.length) return;

    var byId = {};
    links.forEach(function (link) {
      byId[link.getAttribute("data-toc-target")] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            link.classList.remove("is-active");
          });
          var active = byId[entry.target.id];
          if (active) active.classList.add("is-active");
        });
      },
      { rootMargin: "-20% 0% -70% 0%", threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function start() {
    if (started) return;
    started = true;

    window.addEventListener("scroll", requestProgressUpdate, { passive: true });
    window.addEventListener("resize", requestProgressUpdate, { passive: true });
    requestProgressUpdate();
    runIdle(setupToc, 2200);
  }

  window.addEventListener("scroll", start, { once: true, passive: true });
  window.addEventListener("wheel", start, { once: true, passive: true });
  window.addEventListener("touchstart", start, { once: true, passive: true });
  window.addEventListener("pointerdown", start, { once: true, passive: true });
  window.addEventListener("keydown", start, { once: true, passive: true });

  window.setTimeout(start, 18000);
})();
