/**
 * ============================================================
 * TECLINK — Navbar Controller
 * Handles: scroll-based styling, active link highlighting,
 * hamburger menu toggle, smooth scroll, mobile close-on-click
 * ============================================================
 */

(function NavbarController() {
  'use strict';

  let navbar, hamburger, mobileMenu, navLinks;

  function init() {
    navbar      = document.getElementById('navbar');
    hamburger   = document.getElementById('hamburger');
    mobileMenu  = document.getElementById('mobile-menu');
    navLinks    = document.querySelectorAll('.navbar__link');

    if (!navbar) return;

    // Scroll handler
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Run on init

    // Hamburger toggle
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', toggleMobileMenu);

      // Close mobile menu when a link is clicked
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
      });
    }

    // Active section highlighting via IntersectionObserver
    initActiveLinks();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', onAnchorClick);
    });
  }

  function onScroll() {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);
  }

  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
    // Prevent body scroll when menu open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initActiveLinks() {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    });

    sections.forEach(section => observer.observe(section));
  }

  function onAnchorClick(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-h')) || 72;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;

    window.scrollTo({ top, behavior: 'smooth' });
    closeMobileMenu();
  }

  window.NavbarController = { init };

})();
