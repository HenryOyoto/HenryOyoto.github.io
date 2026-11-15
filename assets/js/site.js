/* Henry Oyoto portfolio scripts.
   1. Builds the email and WhatsApp links so they never sit as plain text in the page.
   2. Mobile menu.
   3. Hero slideshow.
   4. Footer year. */
(function () {
  'use strict';
  var d = document;

  /* 1. Contact links */
  var C = { mail: atob('b3lvdG9oZW5yeTIwMjFAZ21haWwuY29t'), wa: atob('MjU0MTE0MzY0OTU2') };
  d.querySelectorAll('[data-contact]').forEach(function (a) {
    var kind = a.getAttribute('data-contact');
    if (kind === 'mail') {
      a.href = 'mailto:' + C.mail + '?subject=' + encodeURIComponent('Hello Henry');
    } else if (kind === 'wa') {
      var text = a.getAttribute('data-text');
      a.href = 'https://wa.me/' + C.wa + (text ? '?text=' + encodeURIComponent(text) : '');
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  /* 2. Mobile menu */
  var toggle = d.getElementById('navToggle');
  var nav = d.getElementById('nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  /* 3. Hero slideshow: slides move in from the right, tint changes with each slide */
  var hero = d.getElementById('hero');
  if (hero) {
    var dots = [].slice.call(hero.querySelectorAll('.dot'));
    var count = dots.length;
    var playBtn = hero.querySelector('.ctl-play');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var INTERVAL = 6500;
    var current = 0, timer = null, playing = !reduce, hovering = false;

    var group = function (i) { return [].slice.call(hero.querySelectorAll('[data-slide="' + i + '"]')); };

    var go = function (to, dir) {
      to = ((to % count) + count) % count;
      if (to === current) return;
      if (dir === undefined) dir = to > current ? 1 : -1;
      var leaving = group(current), entering = group(to);

      /* Park the incoming slide on the correct side without animating */
      entering.forEach(function (el) {
        el.classList.add('no-anim');
        el.classList.remove('is-on');
        el.classList.toggle('is-left', dir < 0);
      });
      void hero.offsetWidth;
      entering.forEach(function (el) {
        el.classList.remove('no-anim', 'is-left');
        el.classList.add('is-on');
        el.removeAttribute('aria-hidden');
      });
      leaving.forEach(function (el) {
        el.classList.remove('is-on');
        el.classList.toggle('is-left', dir > 0);
        el.setAttribute('aria-hidden', 'true');
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-on', i === to);
        if (i === to) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
      });
      current = to;
      schedule();
    };

    var schedule = function () {
      clearTimeout(timer);
      if (!playing || hovering) return;
      timer = setTimeout(function () { go(current + 1, 1); }, INTERVAL);
    };

    hero.querySelectorAll('.pane, .copy-pane').forEach(function (el) {
      if (el.getAttribute('data-slide') !== '0') el.setAttribute('aria-hidden', 'true');
    });

    dots.forEach(function (dot, i) { dot.addEventListener('click', function () { go(i); }); });
    hero.querySelectorAll('.ctl-step').forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = Number(b.getAttribute('data-dir'));
        go(current + dir, dir);
      });
    });
    if (playBtn) {
      if (!playing) playBtn.classList.add('is-paused');
      playBtn.addEventListener('click', function () {
        playing = !playing;
        playBtn.classList.toggle('is-paused', !playing);
        playBtn.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
        schedule();
      });
    }
    hero.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') go(current + 1, 1);
      if (e.key === 'ArrowLeft') go(current - 1, -1);
    });
    hero.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hovering = true; clearTimeout(timer); } });
    hero.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hovering = false; schedule(); } });

    var startX = null;
    hero.addEventListener('touchstart', function (e) { startX = e.touches[0] ? e.touches[0].clientX : null; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var endX = e.changedTouches[0] ? e.changedTouches[0].clientX : startX;
      var dx = endX - startX; startX = null;
      if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }, { passive: true });

    schedule();
  }

  /* 4. Footer year */
  d.querySelectorAll('.year').forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
