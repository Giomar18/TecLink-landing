/**
 * ============================================================
 * TECLINK — Section Renderer
 * Dynamically injects all data-driven content into the DOM:
 * services, steps, technicians, metrics, team, testimonials
 * ============================================================
 */

(function SectionRenderer() {
  'use strict';

  /* ── STAR RATING HELPER ───────────────────────────────── */
  function renderStars(rating) {
    const full  = Math.floor(rating);
    const half  = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty) + ` <small>${rating}</small>`;
  }

  /* ── SERVICES ─────────────────────────────────────────── */
  function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid || !window.TecLinkData?.services) return;

    grid.innerHTML = window.TecLinkData.services.map((s, i) => `
      <article class="service-card reveal-up" data-delay="${i * 80}" role="article">
        <div class="service-card__icon">${s.icon}</div>
        <h3 class="service-card__title">${s.title}</h3>
        <p class="service-card__desc">${s.desc}</p>
        <span class="service-card__tag">${s.tag}</span>
      </article>
    `).join('');
  }

  /* ── HOW IT WORKS (STEPS) ─────────────────────────────── */
  function renderSteps() {
    const container = document.getElementById('steps-container');
    if (!container || !window.TecLinkData?.steps) return;

    container.innerHTML = window.TecLinkData.steps.map((s, i) => `
      <article class="step-card reveal-up" data-delay="${i * 120}" role="article">
        <div class="step-card__number">${s.number}</div>
        <div class="step-card__icon">${s.icon}</div>
        <h3 class="step-card__title">${s.title}</h3>
        <p class="step-card__desc">${s.desc}</p>
      </article>
    `).join('');
  }

  /* ── TECHNICIANS ──────────────────────────────────────── */
  function renderTechnicians() {
    const grid = document.getElementById('technicians-grid');
    if (!grid || !window.TecLinkData?.technicians) return;

    grid.innerHTML = window.TecLinkData.technicians.map((t, i) => `
      <article class="tech-card reveal-scale" data-delay="${i * 70}" role="article">
        <div class="tech-card__badge">${t.badge}</div>
        <div class="tech-card__avatar">
          <span class="tech-card__avatar-emoji">${t.emoji}</span>
        </div>
        <h3 class="tech-card__name">${t.name}</h3>
        <p class="tech-card__specialty">${t.specialty}</p>
        <div class="tech-card__stars">${renderStars(t.stars)}</div>
        <div class="tech-card__info">
          <span class="tech-card__tag">📍 ${t.location}</span>
          <span class="tech-card__tag">⏱️ ${t.time}</span>
          <span class="tech-card__tag">💬 ${t.reviews} reseñas</span>
        </div>
      </article>
    `).join('');
  }

  /* ── METRICS ─────────────────────────────────────────────── */
  function renderMetrics() {
    const grid = document.getElementById('metrics-grid');
    if (!grid || !window.TecLinkData?.metrics) return;

    grid.innerHTML = window.TecLinkData.metrics.map((m, i) => `
      <article class="metric-card reveal-up" data-delay="${i * 80}" role="article">
        <div class="metric-card__icon">${m.icon}</div>
        <div class="metric-card__value">${m.value}</div>
        <div class="metric-card__label">${m.label}</div>
        <p class="metric-card__desc">${m.desc}</p>
      </article>
    `).join('');
  }

  /* ── TEAM ─────────────────────────────────────────────── */
  function renderTeam() {
    const grid = document.getElementById('team-grid');
    if (!grid || !window.TecLinkData?.team) return;

    grid.innerHTML = window.TecLinkData.team.map((member, i) => `
      <article class="team-card reveal-scale" data-delay="${i * 70}" role="article">
        <div class="team-card__photo">
          <img
            src="${member.photo}"
            alt="Foto de ${member.name} — ${member.role}"
            loading="lazy"
            onerror="this.parentElement.innerHTML='<span style=\\'font-size:2rem;display:flex;align-items:center;justify-content:center;height:100%\\'>👤</span>'"
          />
        </div>
        <h3 class="team-card__name">${member.name}</h3>
        <p class="team-card__role">${member.role}</p>
        <span class="team-card__id">${member.id}</span>
      </article>
    `).join('');
  }

  /* ── TESTIMONIALS ─────────────────────────────────────── */
  let currentTestimonial = 0;
  let testimonialInterval = null;

  function renderTestimonials() {
    const track = document.getElementById('testimonials-track');
    const dots  = document.getElementById('testimonials-dots');
    if (!track || !dots || !window.TecLinkData?.testimonials) return;

    const items = window.TecLinkData.testimonials;

    // Render cards
    track.innerHTML = items.map((t) => `
      <article class="testimonial-card glass-card" role="article">
        <div class="testimonial-card__quote">"</div>
        <div class="testimonial-card__content">
          <p class="testimonial-card__text">${t.text}</p>
          <div class="testimonial-card__author">
            <div class="testimonial-card__avatar">${t.avatar}</div>
            <div class="testimonial-card__author-info">
              <strong>${t.author}</strong>
              <span>${t.role}</span>
              <div class="testimonial-card__stars">${'★'.repeat(t.stars)}</div>
            </div>
          </div>
        </div>
      </article>
    `).join('');

    // Render dots
    dots.innerHTML = items.map((_, i) => `
      <button
        class="testimonial-dot ${i === 0 ? 'active' : ''}"
        data-index="${i}"
        aria-label="Ir al testimonio ${i + 1}"
      ></button>
    `).join('');

    // Dot click
    dots.querySelectorAll('.testimonial-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        goToTestimonial(parseInt(dot.dataset.index));
        resetAutoPlay();
      });
    });

    // Auto play
    startAutoPlay();

    // Swipe support
    initSwipe(track);
  }

  function goToTestimonial(index) {
    const items = window.TecLinkData.testimonials;
    if (index < 0) index = items.length - 1;
    if (index >= items.length) index = 0;
    currentTestimonial = index;

    const track = document.getElementById('testimonials-track');
    const dots  = document.querySelectorAll('.testimonial-dot');
    if (track) track.style.transform = `translateX(-${currentTestimonial * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentTestimonial));
  }

  function startAutoPlay() {
    testimonialInterval = setInterval(() => {
      goToTestimonial(currentTestimonial + 1);
    }, 5000);
  }

  function resetAutoPlay() {
    clearInterval(testimonialInterval);
    startAutoPlay();
  }

  function initSwipe(el) {
    let startX = 0;
    el.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    el.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        goToTestimonial(currentTestimonial + (diff > 0 ? 1 : -1));
        resetAutoPlay();
      }
    }, { passive: true });
  }

  /* ── RENDER ALL ───────────────────────────────────────── */
  function init() {
    renderServices();
    renderSteps();
    renderTechnicians();
    renderMetrics();
    renderTeam();
    renderTestimonials();
  }

  window.SectionRenderer = { init };

})();
