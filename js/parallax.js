/**
 * ============================================================
 * TECLINK — Parallax & Mouse Depth Effects
 * Creates immersive 3D depth effects:
 * - Floating hero icons react to mouse position
 * - Background orbs shift with scroll
 * - Sections have subtle parallax on scroll
 * ============================================================
 */

(function ParallaxController() {
  'use strict';

  let floatingIcons = [];
  let mouseX = 0, mouseY = 0;
  let smoothX = 0, smoothY = 0;
  let ticking = false;

  /* ── MOUSE PARALLAX ───────────────────────────────────── */
  function initMouseParallax() {
    floatingIcons = Array.from(document.querySelectorAll('.floating-icon[data-depth]'));
    if (!floatingIcons.length) return;

    document.addEventListener('mousemove', (e) => {
      // Normalize to -1..1 relative to center
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;

      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    }, { passive: true });

    // Also handle device orientation (mobile tilt)
    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', (e) => {
        const gamma = e.gamma || 0; // left-right tilt (-90 to 90)
        const beta  = e.beta  || 0; // front-back tilt (-180 to 180)
        mouseX = Math.max(-1, Math.min(1, gamma / 45));
        mouseY = Math.max(-1, Math.min(1, (beta - 45) / 45));
      }, { passive: true });
    }
  }

  function updateParallax() {
    ticking = false;

    // Smooth lerp
    smoothX += (mouseX - smoothX) * 0.08;
    smoothY += (mouseY - smoothY) * 0.08;

    floatingIcons.forEach(icon => {
      const depth = parseFloat(icon.dataset.depth) || 0.2;
      const moveX = smoothX * depth * 50;
      const moveY = smoothY * depth * 50;
      // Combine with CSS animation (translateY) by using separate transform
      icon.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    // Keep updating until mouse stops
    if (Math.abs(mouseX - smoothX) > 0.001 || Math.abs(mouseY - smoothY) > 0.001) {
      requestAnimationFrame(updateParallax);
    }
  }

  /* ── SCROLL PARALLAX ──────────────────────────────────── */
  function initScrollParallax() {
    const orbs = document.querySelectorAll('.orb');
    let lastScroll = 0;
    let scrollTick = false;

    window.addEventListener('scroll', () => {
      lastScroll = window.scrollY;
      if (!scrollTick) {
        scrollTick = true;
        requestAnimationFrame(() => {
          updateScrollParallax(lastScroll, orbs);
          scrollTick = false;
        });
      }
    }, { passive: true });
  }

  function updateScrollParallax(scrollY, orbs) {
    orbs.forEach((orb, i) => {
      const speed = (i % 2 === 0) ? 0.15 : -0.1;
      orb.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }

  /* ── SECTION TILT EFFECT ──────────────────────────────── */
  function initCardTilt() {
    const cards = document.querySelectorAll(
      '.service-card, .tech-card, .step-card, .metric-card, .team-card'
    );

    cards.forEach(card => {
      card.addEventListener('mousemove', onCardMouseMove);
      card.addEventListener('mouseleave', onCardMouseLeave);
    });
  }

  function onCardMouseMove(e) {
    const card   = e.currentTarget;
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) / (rect.width  / 2);
    const dy     = (e.clientY - cy) / (rect.height / 2);
    const tiltX  = dy * -6;  // Invert Y for natural feel
    const tiltY  = dx *  6;

    card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px) scale(1.01)`;
    card.style.transition = 'transform 0.1s ease';

    // Dynamic lighting shift
    const glowX = ((e.clientX - rect.left) / rect.width)  * 100;
    const glowY = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(0,212,255,0.06) 0%, var(--glass-bg) 60%)`;
  }

  function onCardMouseLeave(e) {
    const card = e.currentTarget;
    card.style.transform = '';
    card.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), background 0.4s ease';
    card.style.background = '';
  }

  /* ── INIT ─────────────────────────────────────────────── */
  function init() {
    // Only on non-touch devices for mouse parallax
    if (window.matchMedia('(hover: hover)').matches) {
      initMouseParallax();
      initCardTilt();
    }
    initScrollParallax();
  }

  window.ParallaxController = { init };

})();
