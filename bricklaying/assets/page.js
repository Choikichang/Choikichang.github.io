// Demo picker with cue points.
(function () {
  document.documentElement.classList.add('js');
  var video = document.querySelector('.demos video');
  var picks = Array.prototype.slice.call(document.querySelectorAll('.demo__pick'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function play() { var p = video.play(); if (p) p.catch(function () {}); }
  function open(pick) {
    picks.forEach(function (p) {
      var on = p === pick;
      p.setAttribute('aria-expanded', on ? 'true' : 'false');
      document.getElementById(p.getAttribute('aria-controls')).hidden = !on;
    });
    video.poster = pick.dataset.poster;
    video.src = pick.dataset.src;
    video.setAttribute('aria-label', pick.querySelector('.demo__name').textContent);
  }
  picks.forEach(function (p) {
    p.addEventListener('click', function () {
      if (p.getAttribute('aria-expanded') !== 'true') open(p);
      play();
    });
  });

  var cues = Array.prototype.slice.call(document.querySelectorAll('.cues button'));
  cues.forEach(function (b) {
    b.addEventListener('click', function () {
      var t = parseFloat(b.dataset.t);
      if (video.readyState >= 1) { video.currentTime = t; play(); }
      else {
        video.addEventListener('loadedmetadata', function () { video.currentTime = t; }, { once: true });
        video.load(); play();
      }
    });
  });
  video.addEventListener('timeupdate', function () {
    var list = cues.filter(function (b) { return !b.closest('.demo__body').hidden; });
    var now = null;
    list.forEach(function (b) { if (video.currentTime >= parseFloat(b.dataset.t) - 0.05) now = b; });
    cues.forEach(function (b) { b.classList.toggle('is-now', b === now); });
  });
  // Start the first clip once, when it is on screen.
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { io.disconnect(); if (video.paused) play(); }
    }, { threshold: 0.6 });
    io.observe(video);
  }
})();
