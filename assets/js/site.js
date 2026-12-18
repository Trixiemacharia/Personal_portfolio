// Progressive enhancement only: the page is complete without this file.
// 1. Scroll progress line in the sticky header.
// 2. Scroll-spy: highlights the nav item for the section in view.
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  var header = document.getElementById('site-header');
  if (!header) return;

  // ---- 1. progress line (passive scroll listener, one update per animation frame)
  var ticking = false;
  function updateProgress() {
    ticking = false;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    header.style.setProperty('--p', p.toFixed(4));
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateProgress();

  // ---- 2. scroll-spy
  var links = Array.prototype.slice.call(document.querySelectorAll('.navlink[data-spy]'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var byId = {};
  links.forEach(function (a) {
    byId[a.getAttribute('data-spy')] = a;
  });
  var targets = Object.keys(byId)
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);
  if (!targets.length) return;

  var current = null;
  function setActive(id) {
    if (id === current) return;
    current = id;
    links.forEach(function (a) {
      var on = a.getAttribute('data-spy') === id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  // A section counts as "in view" when it crosses a thin band just below the header.
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) setActive(e.target.id);
      });
    },
    { rootMargin: '-35% 0px -60% 0px', threshold: 0 }
  );
  targets.forEach(function (t) {
    io.observe(t);
  });
  // Above the first section (hero), nothing is active.
  var hero = document.getElementById('top');
  if (hero) {
    new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) setActive(null);
      },
      { rootMargin: '-35% 0px -60% 0px' }
    ).observe(hero);
  }
})();
