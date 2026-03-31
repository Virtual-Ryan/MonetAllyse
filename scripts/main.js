/* ============================================
   MAIN.JS — MonetAllyse Editorial
   Vanilla JS: nav toggle, scroll effects, form UX
   ============================================ */

(function () {
  'use strict';

  // --- Mobile Nav Toggle ---
  const toggle = document.getElementById('nav-toggle');
  const overlay = document.getElementById('nav-overlay');

  if (toggle && overlay) {
    function syncNavState() {
      var isOpen = document.body.classList.contains('nav-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    toggle.addEventListener('click', function () {
      document.body.classList.toggle('nav-open');
      syncNavState();
    });

    // Close nav when clicking a link
    overlay.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        document.body.classList.remove('nav-open');
        syncNavState();
      });
    });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        document.body.classList.remove('nav-open');
        syncNavState();
      }
    });

    // Close nav on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        document.body.classList.remove('nav-open');
        syncNavState();
      }
    });

    syncNavState();
  }


  // --- Header Scroll Effect ---
  const header = document.getElementById('site-header');

  if (header) {
    var scrolled = false;

    function onScroll() {
      var shouldBeScrolled = window.scrollY > 60;
      if (shouldBeScrolled !== scrolled) {
        scrolled = shouldBeScrolled;
        header.classList.toggle('site-header--scrolled', scrolled);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // check initial state
  }


  // --- Newsletter Form UX ---
  var form = document.getElementById('newsletter-form');
  var success = document.getElementById('newsletter-success');

  if (form && success) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var email = form.querySelector('input[type="email"]');
      if (!email || !email.value) return;

      // Simple email validation
      var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(email.value)) return;

      // Show success state
      form.style.display = 'none';
      var section = form.closest('.newsletter__inner');
      if (section) {
        var desc = section.querySelector('.newsletter__desc');
        var benefits = section.querySelector('.newsletter__benefits');
        var note = section.querySelector('.newsletter__note');

        if (desc) desc.style.display = 'none';
        if (benefits) benefits.style.display = 'none';
        if (note) note.style.display = 'none';
      }
      success.style.display = 'block';
    });
  }


  // --- Reader Prompt Form UX ---
  var promptForm = document.getElementById('prompt-form');
  var promptSuccess = document.getElementById('prompt-success');

  if (promptForm && promptSuccess) {
    promptForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var textarea = promptForm.querySelector('textarea');
      if (!textarea || !textarea.value.trim()) return;

      promptForm.style.display = 'none';
      promptSuccess.style.display = 'block';
    });
  }


  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var headerOffset = 80;
        var elementPosition = target.getBoundingClientRect().top;
        var offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

})();
