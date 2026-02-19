/**
 * Linkpay – Header, mobile menu, smooth scroll, scroll reveal
 */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const menuToggle = document.querySelector('.menu-toggle');
  const navMobile = document.querySelector('.nav-mobile');
  const navMobileLinks = document.querySelectorAll('.nav-mobile-list a');

  // ----- Sticky header: add .scrolled after scrolling -----
  function updateHeaderScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  // ----- Mobile menu toggle -----
  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', function () {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !expanded);
      navMobile.classList.toggle('is-open', !expanded);
      navMobile.setAttribute('aria-hidden', expanded);
      document.body.style.overflow = expanded ? '' : 'hidden';
    });

    navMobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        navMobile.classList.remove('is-open');
        navMobile.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  // ----- Smooth scroll for anchor links -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ----- Scroll reveal: add .reveal when section is in view -----
  const revealSelectors = [
    '.section-title',
    '.section .cards-grid .card',
    '.section .step-card',
    '.section .testimonial',
    '.trust-statement',
    '.trust-sub',
    '.section-subtitle'
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(', '));

  function revealOnScroll() {
    const viewportHeight = window.innerHeight;
    const trigger = viewportHeight * 0.85;

    revealElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < trigger) {
        el.classList.add('reveal');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll, { passive: true });
  window.addEventListener('resize', revealOnScroll);
  revealOnScroll();

  // ----- Feature scroll sections: come in when in view, hide when scrolled past -----
  const scrollSections = document.querySelectorAll('[data-scroll-section]');

  function updateScrollSections() {
    const viewportHeight = window.innerHeight;
    const inThreshold = viewportHeight * 0.6;
    const pastThreshold = -viewportHeight * 0.2;

    scrollSections.forEach(function (section) {
      const rect = section.getBoundingClientRect();
      const top = rect.top;
      const bottom = rect.bottom;

      if (top < inThreshold && bottom > viewportHeight * 0.3) {
        section.classList.add('scroll-in');
        section.classList.remove('scroll-past');
      } else if (top < pastThreshold) {
        section.classList.add('scroll-past');
        section.classList.remove('scroll-in');
      } else {
        section.classList.remove('scroll-in', 'scroll-past');
      }
    });
  }

  window.addEventListener('scroll', updateScrollSections, { passive: true });
  window.addEventListener('resize', updateScrollSections);
  updateScrollSections();
})();
