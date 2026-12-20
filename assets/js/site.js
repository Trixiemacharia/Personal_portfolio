// Progressive enhancement only: the page is complete without this file.
// 1. Scroll progress line in the sticky header.
// 2. Scroll-spy: highlights the nav item for the section in view.
// 3. Mobile menu (under 960px): a real <button aria-expanded>, Escape closes it and returns focus.
// 4. Anchor landings: sections use content-visibility (estimated heights until rendered), so render
//    them for real before the browser scrolls to a #fragment.
(function () {
  'use strict';
  var doc = document.documentElement;

  // ---- 4. anchor landings
  function renderAll() {
    doc.classList.add('cv-off');
  }
  if (location.hash.length > 1) {
    renderAll();
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  // Capture phase: runs before the link's default scroll.
  document.addEventListener(
    'click',
    function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#"]');
      if (a && a.pathname === location.pathname && a.hash.length > 1) renderAll();
    },
    true,
  );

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
  // No read on load: at the top the bar is empty (the CSS default), which avoids a forced layout.
  if (window.scrollY > 0) onScroll();

  // ---- 3. mobile menu
  var btn = header.querySelector('.menu-btn');
  var nav = document.getElementById('primary-nav');
  if (btn && nav) {
    var setOpen = function (open, restoreFocus) {
      header.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('.menu-label').textContent = open ? 'CLOSE' : 'MENU';
      if (!open && restoreFocus) btn.focus();
    };
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true', false);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) setOpen(false, false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) setOpen(false, true);
    });
    var mq = window.matchMedia('(min-width: 960px)');
    var onMq = function () {
      if (mq.matches) setOpen(false, false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onMq);
    else if (mq.addListener) mq.addListener(onMq);
  }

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
