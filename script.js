/* =========================================
   ACADÉMIE DE DANSE PARISIENNE - JavaScript
   ========================================= */

'use strict';

// ---- Navigation ----
const nav = document.querySelector('.nav');
const burger = document.querySelector('.nav__burger');
const mobileMenu = document.querySelector('.nav__mobile');
const mobileClose = document.querySelector('.nav__mobile-close');

function handleScroll() {
  if (window.scrollY > 60) {
    nav?.classList.add('scrolled');
  } else {
    nav?.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

burger?.addEventListener('click', () => {
  mobileMenu?.classList.add('open');
  document.body.style.overflow = 'hidden';
  burger.setAttribute('aria-expanded', 'true');
});

mobileClose?.addEventListener('click', closeMobileMenu);

function closeMobileMenu() {
  mobileMenu?.classList.remove('open');
  document.body.style.overflow = '';
  burger?.setAttribute('aria-expanded', 'false');
}

document.querySelectorAll('.nav__mobile-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu();
    closeLightbox();
  }
});

// ---- Scroll Reveal ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- Active nav link ----
const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

// ---- Lightbox ----
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox__img');
let galleryImages = [];
let currentLightboxIdx = 0;

function openLightbox(src, alt, idx) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  currentLightboxIdx = idx;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  lightbox.setAttribute('aria-hidden', 'false');
  document.querySelector('.lightbox__close')?.focus();
}

function closeLightbox() {
  lightbox?.classList.remove('open');
  document.body.style.overflow = '';
  lightbox?.setAttribute('aria-hidden', 'true');
}

function navigateLightbox(direction) {
  if (galleryImages.length === 0) return;
  currentLightboxIdx = (currentLightboxIdx + direction + galleryImages.length) % galleryImages.length;
  const item = galleryImages[currentLightboxIdx];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
}

document.querySelector('.lightbox__close')?.addEventListener('click', closeLightbox);
document.querySelector('.lightbox__nav--prev')?.addEventListener('click', () => navigateLightbox(-1));
document.querySelector('.lightbox__nav--next')?.addEventListener('click', () => navigateLightbox(1));

lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox?.classList.contains('open')) return;
  if (e.key === 'ArrowLeft') navigateLightbox(-1);
  if (e.key === 'ArrowRight') navigateLightbox(1);
});

// Initialise galerie
function initGallery() {
  const items = document.querySelectorAll('.galerie__item');
  galleryImages = Array.from(items).map(item => {
    const img = item.querySelector('img');
    return { src: img?.src || '', alt: img?.alt || '' };
  });

  items.forEach((item, idx) => {
    item.addEventListener('click', () => {
      openLightbox(galleryImages[idx].src, galleryImages[idx].alt, idx);
    });
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `Voir l'image ${idx + 1}`);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(galleryImages[idx].src, galleryImages[idx].alt, idx);
      }
    });
  });
}

// ---- Galerie Tabs ----
function initGalerieTabs() {
  const tabs = document.querySelectorAll('.galerie__tab');
  const items = document.querySelectorAll('.galerie__item');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const category = tab.dataset.category;
      items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
          item.style.display = '';
          setTimeout(() => { item.style.opacity = '1'; }, 10);
        } else {
          item.style.opacity = '0';
          setTimeout(() => { item.style.display = 'none'; }, 300);
        }
      });
    });
  });
}

// ---- Planning Filters ----
function initPlanningFilters() {
  const filters = document.querySelectorAll('.planning__filter');
  const rows = document.querySelectorAll('.planning__table tbody tr');

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      filters.forEach(f => {
        f.classList.remove('active');
        f.setAttribute('aria-pressed', 'false');
      });
      filter.classList.add('active');
      filter.setAttribute('aria-pressed', 'true');

      const value = filter.dataset.filter;
      rows.forEach(row => {
        if (value === 'all' || row.dataset.discipline === value || row.dataset.level === value) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
}

// ---- FAQ Accordion ----
function initFAQ() {
  const items = document.querySelectorAll('.faq__item');
  items.forEach(item => {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    question?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq__question')?.setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if wasn't open)
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
      }
    });

    // Accessibility
    question?.setAttribute('aria-expanded', 'false');
    question?.setAttribute('aria-controls', answer?.id || '');
  });
}

// ---- Contact Form Validation ----
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Clear errors
    form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

    // Validate fields
    const fields = [
      { id: 'contact-nom', msg: 'Veuillez entrer votre nom.' },
      { id: 'contact-email', msg: 'Veuillez entrer une adresse email valide.', type: 'email' },
      { id: 'contact-sujet', msg: 'Veuillez choisir un sujet.' },
      { id: 'contact-message', msg: 'Veuillez entrer votre message (min. 10 caractères).', minLength: 10 }
    ];

    fields.forEach(({ id, msg, type, minLength }) => {
      const input = form.querySelector(`#${id}`);
      const group = input?.closest('.form-group');
      const error = group?.querySelector('.form-error');

      let fieldValid = true;

      if (!input?.value.trim()) {
        fieldValid = false;
      } else if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        fieldValid = false;
      } else if (minLength && input.value.trim().length < minLength) {
        fieldValid = false;
      }

      if (!fieldValid) {
        group?.classList.add('error');
        if (error) error.textContent = msg;
        valid = false;
      }
    });

    if (valid) {
      // Simulate success
      const success = form.querySelector('.form-success');
      if (success) {
        success.style.display = 'block';
        form.reset();
        success.setAttribute('role', 'alert');
        setTimeout(() => { success.style.display = 'none'; }, 6000);
      }
    } else {
      // Focus first error
      const firstError = form.querySelector('.form-group.error input, .form-group.error select, .form-group.error textarea');
      firstError?.focus();
    }
  });
}

// ---- Lazy loading images (native) ----
document.querySelectorAll('img[data-src]').forEach(img => {
  img.loading = 'lazy';
  img.src = img.dataset.src;
});

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Init on DOMContentLoaded ----
document.addEventListener('DOMContentLoaded', () => {
  initGallery();
  initGalerieTabs();
  initPlanningFilters();
  initFAQ();
  initContactForm();
});
