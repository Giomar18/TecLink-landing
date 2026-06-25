/**
 * ============================================================
 * TECLINK — Loader Animation
 * Typewriter effect on brand name + tagline, then reveals
 * the main page with the particle system.
 * ============================================================
 */

(function Loader() {
  'use strict';

  const BRAND_TEXT   = 'TecLink';
  const TAGLINE_TEXT = 'Conectando Lima con confianza ⚡';
  const TYPE_SPEED   = 90;   // ms per character
  const PAUSE_AFTER  = 600;  // ms to pause after typing
  const FADE_DELAY   = 400;  // ms before starting fade-out

  let brandEl    = null;
  let taglineEl  = null;
  let loaderEl   = null;

  function typeText(el, text, speed, callback) {
    let i = 0;
    function type() {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
        setTimeout(type, speed + Math.random() * 30);
      } else if (callback) {
        setTimeout(callback, PAUSE_AFTER);
      }
    }
    type();
  }

  function revealPage() {
    // Fade out loader
    loaderEl.classList.add('fade-out');

    // After transition, remove loader from DOM and show canvas
    setTimeout(() => {
      loaderEl.style.display = 'none';
      document.body.classList.remove('loading');

      // Show particles
      if (window.ParticleSystem) {
        window.ParticleSystem.show();
      }

      // Show sound toggle
      const soundBtn = document.getElementById('sound-toggle');
      if (soundBtn) soundBtn.classList.add('visible');

      // Trigger entrance animations
      if (window.AnimationController) {
        window.AnimationController.init();
      }

    }, 700);
  }

  function init() {
    loaderEl   = document.getElementById('loader');
    brandEl    = document.getElementById('loader-brand');
    taglineEl  = document.getElementById('loader-tagline');

    if (!loaderEl || !brandEl) {
      revealPage();
      return;
    }

    // Type brand name first
    typeText(brandEl, BRAND_TEXT, TYPE_SPEED, () => {
      // Then type tagline
      typeText(taglineEl, TAGLINE_TEXT, 40, () => {
        // Pause, then reveal
        setTimeout(revealPage, FADE_DELAY);
      });
    });
  }

  // Auto-init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
