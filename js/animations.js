/**
 * ============================================================
 * TECLINK — Scroll Animation Controller
 * Uses IntersectionObserver to reveal elements as they
 * enter the viewport. Also handles stat counter animations.
 * ============================================================
 */

(function AnimationController() {
  'use strict';

  /* ── REVEAL OBSERVER ──────────────────────────────────── */
  function initReveal() {
    const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el    = entry.target;
        const delay = parseInt(el.dataset.delay) || 0;

        setTimeout(() => {
          el.classList.add('revealed');
        }, delay);

        // Unobserve after revealing (one-shot animation)
        observer.unobserve(el);
      });
    }, {
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.1
    });

    elements.forEach(el => observer.observe(el));
  }

  /* ── COUNTER ANIMATION ────────────────────────────────── */
  function animateCounter(el) {
    const target  = parseInt(el.dataset.count) || 0;
    const duration = 1800; // ms
    const start   = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  }

  /* ── STAGGERED CHILDREN ───────────────────────────────── */
  function initStagger() {
    const grids = document.querySelectorAll(
      '.services__grid, .technicians__grid, .team__grid, .metrics__grid'
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const children = entry.target.children;
        Array.from(children).forEach((child, i) => {
          setTimeout(() => {
            child.classList.add('revealed');
          }, i * 80);
        });
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.05
    });

    grids.forEach(grid => {
      // Add reveal class to each child
      Array.from(grid.children).forEach(child => {
        child.classList.add('reveal-scale');
      });
      observer.observe(grid);
    });
  }

  /* ── INIT ─────────────────────────────────────────────── */
  function init() {
    initReveal();
    initCounters();
    initStagger();
  }

  window.AnimationController = { init };

})();
