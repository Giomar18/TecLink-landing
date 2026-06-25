/**
 * ============================================================
 * TECLINK — Interactive Particle System v2
 * Ultra-fluid particles with physics simulation.
 *
 * Features:
 * - Particles with spring physics (elastic attraction to mouse)
 * - Turbulence and repulsion near cursor
 * - Velocity + friction for smooth organic movement
 * - Connections drawn between close particles
 * - Click: burst explosion
 * - Ambient floating particles
 * - Custom cursor: smooth dual-ring with morphing
 * ============================================================
 */

(function ParticleSystem() {
  'use strict';

  /* ── CONFIG ───────────────────────────────────────────── */
  const CFG = {
    count:        120,
    ambientCount: 40,
    baseRadius:   0.8,
    maxRadius:    2.0,
    friction:     0.94,
    spring:       0.006,
    repulse:      80,
    repulseForce: 0.3,
    connectDist:  60,
    burstCount:   18,
    orbitRadius:  320,
    colors: {
      primary:   { r: 26,  g: 86,  b: 219 },  // Brand blue
      secondary: { r: 14,  g: 165, b: 233 },  // Sky blue
      accent:    { r: 99,  g: 140, b: 255 },  // Periwinkle
    }
  };

  /* ── STATE ────────────────────────────────────────────── */
  let canvas, ctx;
  let W = 0, H = 0;
  let mouse = { x: -999, y: -999, active: false };
  let particles     = [];
  let ambientParts  = [];
  let burstParts    = [];
  let raf           = null;

  /* ══════════════════════════════════════════════════════
     CURSOR-FOLLOWING PARTICLE
     Each has position, velocity, and spring physics.
  ══════════════════════════════════════════════════════ */
  class Particle {
    constructor() {
      // Spawn spread across the whole canvas, not near mouse
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;

      // Tiny radius — just small dots
      this.r = Math.random() * (CFG.maxRadius - CFG.baseRadius) + CFG.baseRadius;

      // Mostly cyan with hints of violet — very subtle
      const palette = [CFG.colors.primary, CFG.colors.secondary, CFG.colors.accent];
      this.color = palette[Math.floor(Math.random() * palette.length)];

      // KEY: very low alpha so they're barely visible
      this.alpha = 0.08 + Math.random() * 0.20;  // 0.08 – 0.28 max

      // Wander
      this.wanderAngle = Math.random() * Math.PI * 2;
      this.wanderSpeed = 0.005 + Math.random() * 0.01;

      // Large spread offset — particles orbit far away from cursor
      const angle  = Math.random() * Math.PI * 2;
      const radius = CFG.orbitRadius * (0.5 + Math.random() * 1.0); // 160-480px from cursor
      this.offsetX = Math.cos(angle) * radius;
      this.offsetY = Math.sin(angle) * radius;

      // Pulse for twinkling
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.pulseSpeed = 0.008 + Math.random() * 0.012;
    }

    update() {
      // Target = mouse + large personal orbit offset (spread far away)
      const tx = mouse.x + this.offsetX;
      const ty = mouse.y + this.offsetY;

      // Very weak spring — floaty, dreamlike drift
      const dx = tx - this.x;
      const dy = ty - this.y;
      this.vx += dx * CFG.spring;
      this.vy += dy * CFG.spring;

      // Gentle repulsion only when particle accidentally gets close
      const cdx = this.x - mouse.x;
      const cdy = this.y - mouse.y;
      const dist = Math.sqrt(cdx * cdx + cdy * cdy);
      if (dist < CFG.repulse && dist > 0) {
        const force = (CFG.repulse - dist) / CFG.repulse * CFG.repulseForce;
        this.vx += (cdx / dist) * force * 2;
        this.vy += (cdy / dist) * force * 2;
      }

      // Wander drift — makes each particle feel independent
      this.wanderAngle += this.wanderSpeed;
      this.vx += Math.cos(this.wanderAngle) * 0.03;
      this.vy += Math.sin(this.wanderAngle) * 0.03;

      // High friction = floaty, slow
      this.vx *= CFG.friction;
      this.vy *= CFG.friction;

      this.x += this.vx;
      this.y += this.vy;

      // Pulse twinkle
      this.pulsePhase += this.pulseSpeed;

      // Soft boundary wrap
      if (this.x < -10) this.x = W + 10;
      if (this.x > W + 10) this.x = -10;
      if (this.y < -10) this.y = H + 10;
      if (this.y > H + 10) this.y = -10;
    }

    draw() {
      // Twinkle: alpha oscillates gently
      const a = this.alpha * (0.6 + Math.sin(this.pulsePhase) * 0.4);

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color.r},${this.color.g},${this.color.b},${a})`;
      ctx.fill();
    }
  }

  /* ══════════════════════════════════════════════════════
     AMBIENT BACKGROUND PARTICLE (slow, independent drift)
  ══════════════════════════════════════════════════════ */
  class AmbientParticle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x  = initial ? Math.random() * W : (Math.random() < 0.5 ? -5 : W + 5);
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.3) * 0.4;
      this.r  = Math.random() * 1.2 + 0.3;
      this.alpha = Math.random() * 0.25 + 0.05;
      this.pulseT = Math.random() * Math.PI * 2;
      this.pulseS = 0.005 + Math.random() * 0.008;
      this.color  = Math.random() > 0.5 ? CFG.colors.primary : CFG.colors.secondary;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.pulseT += this.pulseS;
      this.currentAlpha = this.alpha * (0.6 + Math.sin(this.pulseT) * 0.4);
      if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color.r},${this.color.g},${this.color.b},${this.currentAlpha})`;
      ctx.fill();
    }
  }

  /* ══════════════════════════════════════════════════════
     BURST PARTICLE (click explosion)
  ══════════════════════════════════════════════════════ */
  class BurstParticle {
    constructor(x, y) {
      this.x   = x;
      this.y   = y;
      const a  = Math.random() * Math.PI * 2;
      const s  = 2 + Math.random() * 7;
      this.vx  = Math.cos(a) * s;
      this.vy  = Math.sin(a) * s;
      this.r   = Math.random() * 3.5 + 1;
      this.life = 1.0;
      this.decay = 0.012 + Math.random() * 0.018;
      this.gravity = 0.12;
      const palette = [CFG.colors.primary, CFG.colors.secondary, CFG.colors.accent];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }

    update() {
      this.vy   += this.gravity;
      this.vx   *= 0.96;
      this.vy   *= 0.96;
      this.x    += this.vx;
      this.y    += this.vy;
      this.life -= this.decay;
      this.r    *= 0.98;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(0.1, this.r), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color.r},${this.color.g},${this.color.b},${this.life})`;
      ctx.fill();
      // Bright core
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(0.05, this.r * 0.4), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${this.life * 0.6})`;
      ctx.fill();
    }

    isDead() { return this.life <= 0 || this.r < 0.1; }
  }

  /* ── HELPERS ──────────────────────────────────────────── */
  function lerpColor(a, b, t) {
    return {
      r: Math.round(a.r + (b.r - a.r) * t),
      g: Math.round(a.g + (b.g - a.g) * t),
      b: Math.round(a.b + (b.b - a.b) * t),
    };
  }

  /* ── CONNECTIONS ──────────────────────────────────────── */
  // Very faint, only when particles happen to drift close
  function drawConnections() {
    const len = particles.length;
    for (let i = 0; i < len; i++) {
      for (let j = i + 1; j < len; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CFG.connectDist) {
          // Very faint lines — barely perceptible
          const a = (1 - dist / CFG.connectDist) * 0.06;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,212,255,${a})`;
          ctx.lineWidth   = 0.4;
          ctx.stroke();
        }
      }
    }
  }

  /* ── INIT ─────────────────────────────────────────────── */
  function init() {
    canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Populate
    for (let i = 0; i < CFG.count; i++)        particles.push(new Particle());
    for (let i = 0; i < CFG.ambientCount; i++) ambientParts.push(new AmbientParticle());

    // Mouse tracking
    document.addEventListener('mousemove', e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }, { passive: true });
    document.addEventListener('mouseleave', () => { mouse.active = false; });

    // Touch
    document.addEventListener('touchmove', e => {
      if (e.touches[0]) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.active = true;
      }
    }, { passive: true });
    document.addEventListener('touchstart', e => {
      if (e.touches[0]) {
        spawnBurst(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    // Click burst
    document.addEventListener('click', e => spawnBurst(e.clientX, e.clientY));

    raf = requestAnimationFrame(loop);
  }

  function spawnBurst(x, y) {
    for (let i = 0; i < CFG.burstCount; i++) {
      burstParts.push(new BurstParticle(x, y));
    }
  }

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  /* ── LOOP ─────────────────────────────────────────────── */
  function loop() {
    raf = requestAnimationFrame(loop);
    ctx.clearRect(0, 0, W, H);

    // Ambient layer
    for (const p of ambientParts) { p.update(); p.draw(); }

    // Connections
    drawConnections();

    // Cursor particles
    for (const p of particles) { p.update(); p.draw(); }

    // Burst particles
    burstParts = burstParts.filter(p => { p.update(); p.draw(); return !p.isDead(); });
  }

  /* ══════════════════════════════════════════════════════
     CUSTOM CURSOR — ultra-smooth dual ring
  ══════════════════════════════════════════════════════ */
  function initCustomCursor() {
    // Only on pointer/hover devices
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    // Create elements
    const dot   = document.createElement('div');
    const ring1 = document.createElement('div'); // Inner ring
    const ring2 = document.createElement('div'); // Outer ring

    dot.className   = 'cursor-dot';
    ring1.className = 'cursor-ring cursor-ring--inner';
    ring2.className = 'cursor-ring cursor-ring--outer';

    // Extra styles for second ring
    ring2.style.cssText = `
      position:fixed; width:56px; height:56px;
      border:1px solid rgba(26,86,219,0.25);
      border-radius:50%; pointer-events:none;
      z-index:9997; transform:translate(-50%,-50%);
      transition: width 0.3s ease, height 0.3s ease, border-color 0.3s ease;
    `;

    document.body.appendChild(dot);
    document.body.appendChild(ring1);
    document.body.appendChild(ring2);

    // Positions for each element (separate lerp speeds)
    let pos = {
      dot:   { x: W/2, y: H/2 },
      ring1: { x: W/2, y: H/2 },
      ring2: { x: W/2, y: H/2 },
    };

    // Lerp speeds — dot fastest, ring2 slowest for trail effect
    const speed = { dot: 1.0, ring1: 0.18, ring2: 0.10 };

    document.addEventListener('mousemove', e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    let isHover = false;

    function animateCursor() {
      // Dot: instant
      pos.dot.x   = mouse.x;
      pos.dot.y   = mouse.y;
      // Ring1: fast lerp
      pos.ring1.x += (mouse.x - pos.ring1.x) * speed.ring1;
      pos.ring1.y += (mouse.y - pos.ring1.y) * speed.ring1;
      // Ring2: slow lerp (lags behind)
      pos.ring2.x += (mouse.x - pos.ring2.x) * speed.ring2;
      pos.ring2.y += (mouse.y - pos.ring2.y) * speed.ring2;

      dot.style.left   = pos.dot.x   + 'px';
      dot.style.top    = pos.dot.y   + 'px';
      ring1.style.left = pos.ring1.x + 'px';
      ring1.style.top  = pos.ring1.y + 'px';
      ring2.style.left = pos.ring2.x + 'px';
      ring2.style.top  = pos.ring2.y + 'px';

      // Stretch ring2 based on velocity (feels elastic)
      const dx = pos.ring1.x - pos.ring2.x;
      const dy = pos.ring1.y - pos.ring2.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      const stretch = Math.max(1, 1 + dist * 0.04);
      const angle   = Math.atan2(dy, dx) * 180 / Math.PI;
      ring2.style.transform = `translate(-50%,-50%) rotate(${angle}deg) scaleX(${stretch}) scaleY(${1/stretch})`;

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover state on interactive elements
    const sel = 'a, button, input, select, textarea, label, [data-hover]';
    document.addEventListener('mouseover', e => {
      if (e.target instanceof Element && e.target.closest(sel)) {
        isHover = true;
        dot.style.transform   = 'translate(-50%,-50%) scale(0)';
        ring1.classList.add('hover');
        ring2.style.width  = '70px';
        ring2.style.height = '70px';
        ring2.style.borderColor = 'rgba(26,86,219,0.5)';
      }
    });
    document.addEventListener('mouseout', e => {
      if (e.target instanceof Element && e.target.closest(sel)) {
        isHover = false;
        dot.style.transform   = 'translate(-50%,-50%) scale(1)';
        ring1.classList.remove('hover');
        ring2.style.width  = '56px';
        ring2.style.height = '56px';
        ring2.style.borderColor = 'rgba(26,86,219,0.25)';
      }
    });
  }

  /* ── PUBLIC API ───────────────────────────────────────── */
  window.ParticleSystem = {
    init,
    initCustomCursor,
    show() {
      if (canvas) canvas.classList.add('visible');
    }
  };

})();
