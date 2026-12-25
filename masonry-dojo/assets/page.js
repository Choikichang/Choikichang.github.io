// Play each clip only while it is on screen. Copy the BibTeX entry.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (v.dataset.held) return;
          var p = v.play(); if (p) p.catch(function () {});
        } else if (!v.paused) { v.dataset.auto = '1'; v.pause(); }
      });
    }, { threshold: 0.4 });
    Array.prototype.forEach.call(document.querySelectorAll('video'), function (v) {
      // A clip the reader paused stays paused.
      v.addEventListener('pause', function () { if (v.dataset.auto) delete v.dataset.auto; else v.dataset.held = '1'; });
      v.addEventListener('play', function () { delete v.dataset.held; });
      io.observe(v);
    });
  }
  var b = document.querySelector('.bib button');
  if (b && navigator.clipboard) b.addEventListener('click', function () {
    navigator.clipboard.writeText(document.querySelector('.bib pre').textContent.trim()).then(function () {
      var t = b.textContent; b.textContent = b.dataset.done; setTimeout(function () { b.textContent = t; }, 1600);
    });
  });
  else if (b) b.hidden = true;
})();
