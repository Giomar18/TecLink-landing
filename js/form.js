/**
 * ============================================================
 * TECLINK — Contact Form Handler
 * Client-side validation + simulated submission with feedback
 * ============================================================
 */

(function FormHandler() {
  'use strict';

  function init() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', onSubmit);

    // Live validation on blur
    form.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => clearError(input));
    });
  }

  /* ── VALIDATION ───────────────────────────────────────── */
  function validateField(field) {
    const id    = field.id;
    const value = field.value.trim();
    let   error = '';

    if (id === 'contact-name') {
      if (!value) error = 'Por favor ingresa tu nombre.';
      else if (value.length < 2) error = 'El nombre debe tener al menos 2 caracteres.';
    } else if (id === 'contact-email') {
      if (!value) error = 'El correo electrónico es requerido.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Ingresa un correo válido.';
    } else if (id === 'contact-role') {
      if (!value) error = 'Por favor selecciona una opción.';
    }

    const errEl = document.getElementById('error-' + id.replace('contact-', ''));
    if (errEl) errEl.textContent = error;
    field.classList.toggle('error', !!error);
    return !error;
  }

  function clearError(field) {
    const id    = field.id.replace('contact-', '');
    const errEl = document.getElementById('error-' + id);
    if (errEl) errEl.textContent = '';
    field.classList.remove('error');
  }

  function validateAll(form) {
    const fields = ['contact-name', 'contact-email', 'contact-role'];
    return fields.every(id => validateField(document.getElementById(id)));
  }

  /* ── SUBMIT ───────────────────────────────────────────── */
  function onSubmit(e) {
    e.preventDefault();
    const form = e.target;

    if (!validateAll(form)) return;

    // Show loading state
    const submitBtn  = document.getElementById('contact-submit');
    const submitText = document.getElementById('submit-text');
    const submitLoad = document.getElementById('submit-loading');
    submitBtn.disabled = true;
    if (submitText) submitText.style.display = 'none';
    if (submitLoad) submitLoad.style.display = 'inline';

    // Simulate API call (replace with real endpoint)
    setTimeout(() => {
      // Show success message
      const formWrapper = document.querySelector('.contact__form-wrapper');
      const successEl   = document.getElementById('contact-success');
      if (formWrapper && successEl) {
        form.style.display = 'none';
        successEl.style.display = 'block';

        // Trigger burst effect at form position
        const rect = formWrapper.getBoundingClientRect();
        const cx   = rect.left + rect.width  / 2;
        const cy   = rect.top  + rect.height / 2;
        document.dispatchEvent(new MouseEvent('click', {
          clientX: cx,
          clientY: cy,
          bubbles: true
        }));
      }
    }, 1800);
  }

  window.FormHandler = { init };

})();
