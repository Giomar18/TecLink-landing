/**
 * ============================================================
 * TECLINK — Main Application Orchestrator
 * Initializes all modules in correct order after DOM is ready.
 * Entry point for the entire application.
 * ============================================================
 */

(function TecLinkApp() {
  'use strict';

  /**
   * Boot sequence:
   * 1. Sections rendered (DOM populated with data)
   * 2. Particle system init (canvas ready)
   * 3. Custom cursor (desktop only)
   * 4. Navbar (event listeners)
   * 5. Parallax (mouse + scroll effects)
   * 6. Sound system (button listener)
   * 7. Animations triggered after loader finishes
   */
  function boot() {
    try {
      // 1. Populate all sections with data
      if (window.SectionRenderer) {
        window.SectionRenderer.init();
      }

      // 2. Start particle canvas
      if (window.ParticleSystem) {
        window.ParticleSystem.init();
        window.ParticleSystem.initCustomCursor();
      }

      // 3. Navbar behavior
      if (window.NavbarController) {
        window.NavbarController.init();
      }

      // 4. Parallax + card tilt
      if (window.ParallaxController) {
        window.ParallaxController.init();
      }

      // 5. Sound toggle
      if (window.SoundSystem) {
        window.SoundSystem.init();
      }

      // 6. Form handler
      if (window.FormHandler) {
        window.FormHandler.init();
      }

      // Note: AnimationController.init() is called by the Loader
      // after the loading screen finishes (see loader.js)

    } catch (err) {
      console.error('[TecLink] Boot error:', err);
      // Graceful fallback — still show the page
      document.body.classList.remove('loading');
      const loader = document.getElementById('loader');
      if (loader) loader.style.display = 'none';
      if (window.AnimationController) {
        window.AnimationController.init();
      }
    }
  }

  /* ── PERFORMANCE MONITORING ───────────────────────────── */
  if (window.performance && window.performance.mark) {
    window.performance.mark('teclink-boot-start');
  }

  /* ── DOM READY ────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* ── GLOBAL ERROR HANDLER ─────────────────────────────── */
  window.addEventListener('error', (e) => {
    console.warn('[TecLink] Runtime error:', e.message);
    // Ensure page is visible even on error
    document.body.classList.remove('loading');
  });

  /* ── VISIBILITY CHANGE ────────────────────────────────── */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && window.SoundSystem) {
      window.SoundSystem.stop();
    }
  });

})();
