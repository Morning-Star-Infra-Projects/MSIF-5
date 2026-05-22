/* navigation.js — MPA Navigation & UI Logic
   Morning Star Infra Projects
   Handles: hamburger menu, header scroll shadow, mobile menu close on link click,
            active nav link highlighting.
   Does NOT intercept or prevent any <a href> navigation — links work natively.
   Note: openModal / closeModal are defined in main.min.js (from forms.js merge). */

'use strict';

(function () {

  // ── DOM refs ────────────────────────────────────────────────────────────────
  var hamburger  = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobile-menu');
  var siteHeader = document.getElementById('site-header');

  // ── Hamburger toggle ────────────────────────────────────────────────────────
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // ── Close mobile menu when any mobile link is clicked ──────────────────────
  if (mobileMenu) {
    mobileMenu.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (link) {
        mobileMenu.classList.remove('open');
        if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── Header scroll shadow ────────────────────────────────────────────────────
  if (siteHeader) {
    window.addEventListener('scroll', function () {
      siteHeader.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // ── Active nav link: highlight the link matching the current page ───────────
  var currentFile = window.location.pathname.replace(/^.*\//, '') || 'index.html';
  document.querySelectorAll('.nav-link, .drop-link, .mob-link').forEach(function (el) {
    var href = (el.getAttribute('href') || '').replace(/^.*\//, '');
    if (href && href === currentFile) {
      el.classList.add('active');
    }
  });

})();
