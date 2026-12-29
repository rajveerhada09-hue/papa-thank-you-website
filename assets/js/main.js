/* ==========================================================================
   Papa Ji — site interactions
   Navigation, scroll UI, reveals, fireflies, gallery lightbox, print
   ========================================================================== */
(function () {
  'use strict';

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const html = document.documentElement;
  const body = document.body;

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  const navToggle = $('#navToggle');
  const mobileMenu = $('#mobileMenu');
  let menuTimer = null;

  function isMenuOpen() {
    return navToggle && navToggle.getAttribute('aria-expanded') === 'true';
  }

  function openMenu() {
    if (!navToggle || !mobileMenu) return;
    window.clearTimeout(menuTimer);
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Menu band karo');
    mobileMenu.hidden = false;
    requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
    body.classList.add('menu-open');
  }

  function closeMenu(returnFocus = false) {
    if (!navToggle || !mobileMenu || !isMenuOpen()) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Menu kholo');
    mobileMenu.classList.remove('is-open');
    body.classList.remove('menu-open');
    menuTimer = window.setTimeout(() => {
      if (!isMenuOpen()) mobileMenu.hidden = true;
    }, 280);
    if (returnFocus) navToggle.focus({ preventScroll: true });
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      if (isMenuOpen()) closeMenu();
      else openMenu();
    });

    $$('a', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => closeMenu());
    });

    document.addEventListener('click', (event) => {
      if (!isMenuOpen()) return;
      if (mobileMenu.contains(event.target) || navToggle.contains(event.target)) return;
      closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && isMenuOpen()) closeMenu();
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Scroll UI: header state, reading progress, active nav, back to top
     ------------------------------------------------------------------------ */
  const header = $('#siteHeader');
  const progressBar = $('#scrollProgress');
  const toTop = $('#toTop');
  const navLinks = $$('[data-nav]');
  const sections = ['home', 'about', 'memories', 'letters', 'closing']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  let activeSection = '';
  let scrollTicking = false;

  function setActiveNav(id) {
    if (id === activeSection) return;
    activeSection = id;
    navLinks.forEach((link) => {
      const match = link.dataset.nav === id;
      link.classList.toggle('is-active', match);
      if (match) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateActiveNav() {
    if (!sections.length) return;
    const marker = window.scrollY + window.innerHeight * 0.36;
    let current = sections[0].id;
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= marker) current = section.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    setActiveNav(current);
  }

  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-visible', y > 620);

    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(y / scrollable, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    updateActiveNav();
    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  updateScrollUI();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  const revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -5% 0px'
    });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Fireflies
     ------------------------------------------------------------------------ */
  (function initFireflies() {
    if (reduceMotion) return;
    const container = $('#fireflies');
    if (!container) return;

    const count = window.innerWidth < 640 ? 11 : 20;
    const rand = (min, max) => Math.random() * (max - min) + min;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const fly = document.createElement('span');
      fly.className = 'firefly';
      const size = rand(3, 7).toFixed(1);
      fly.style.left = `${rand(2, 98).toFixed(1)}%`;
      fly.style.top = `${rand(8, 94).toFixed(1)}%`;
      fly.style.width = `${size}px`;
      fly.style.height = `${size}px`;
      fly.style.setProperty('--fx', `${rand(-56, 56).toFixed(0)}px`);
      fly.style.setProperty('--fy', `${rand(-84, -28).toFixed(0)}px`);
      fly.style.setProperty('--dur', `${rand(7, 15).toFixed(1)}s`);
      fly.style.setProperty('--delay', `${(-rand(0, 14)).toFixed(1)}s`);
      fragment.appendChild(fly);
    }

    container.appendChild(fragment);
  }());

  /* ------------------------------------------------------------------------
     Print letters
     ------------------------------------------------------------------------ */
  const printBtn = $('#printLetters');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  /* ------------------------------------------------------------------------
     Gallery lightbox
     ------------------------------------------------------------------------ */
  const galleryItems = $$('.gallery__item');
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCount = $('#lightboxCount');
  const lightboxThumbs = $('#lightboxThumbs');
  const lightboxClose = $('#lightboxClose');
  const lightboxPrev = $('#lightboxPrev');
  const lightboxNext = $('#lightboxNext');

  if (!galleryItems.length || !lightbox || !lightboxImg || !lightboxCount ||
      !lightboxThumbs || !lightboxClose || !lightboxPrev || !lightboxNext) {
    return;
  }

  const photos = galleryItems.map((item) => {
    const img = $('img', item);
    return {
      full: item.dataset.full || (img ? img.src : ''),
      thumb: img ? img.getAttribute('src') : (item.dataset.full || ''),
      alt: item.dataset.alt || (img ? img.alt : '')
    };
  });

  const thumbEls = [];
  const thumbFragment = document.createDocumentFragment();

  photos.forEach((photo, index) => {
    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'lightbox__thumb';
    thumb.setAttribute('aria-label', `Tasveer ${index + 1} kholo`);
    const thumbImg = document.createElement('img');
    thumbImg.src = photo.thumb;
    thumbImg.alt = '';
    thumbImg.loading = 'lazy';
    thumbImg.draggable = false;
    thumb.appendChild(thumbImg);
    thumb.addEventListener('click', () => showPhoto(index));
    thumbFragment.appendChild(thumb);
    thumbEls.push(thumb);
  });
  lightboxThumbs.appendChild(thumbFragment);

  let currentPhoto = 0;
  let lightboxOpen = false;
  let lastFocused = null;
  let closeTimer = null;
  const pad = (n) => String(n).padStart(2, '0');

  function preloadAround(index) {
    [-1, 1].forEach((offset) => {
      const neighbour = photos[(index + offset + photos.length) % photos.length];
      if (!neighbour) return;
      const preload = new Image();
      preload.src = neighbour.full;
    });
  }

  function showPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;
    const photo = photos[currentPhoto];

    lightboxImg.classList.add('is-loading');
    lightboxImg.src = photo.full;
    lightboxImg.alt = photo.alt;
    lightboxCount.textContent = `${pad(currentPhoto + 1)} / ${pad(photos.length)}`;

    thumbEls.forEach((thumb, i) => {
      const active = i === currentPhoto;
      thumb.classList.toggle('is-active', active);
      if (active) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });

    const activeThumb = thumbEls[currentPhoto];
    if (activeThumb && typeof activeThumb.scrollIntoView === 'function') {
      activeThumb.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }

    requestAnimationFrame(() => {
      if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
        lightboxImg.classList.remove('is-loading');
      }
    });

    preloadAround(currentPhoto);
  }

  function openLightbox(index) {
    lastFocused = document.activeElement;
    window.clearTimeout(closeTimer);
    lightbox.hidden = false;
    currentPhoto = index;
    showPhoto(currentPhoto);
    lightboxOpen = true;
    html.classList.add('lightbox-open');
    body.classList.add('lightbox-open');
    requestAnimationFrame(() => {
      lightbox.classList.add('is-open');
      lightboxClose.focus({ preventScroll: true });
      /* Second attempt after the first painted frame, in case the browser was still
         applying the visibility change when the first focus() call ran. */
      window.setTimeout(() => {
        if (lightboxOpen && !lightbox.contains(document.activeElement)) {
          lightboxClose.focus({ preventScroll: true });
        }
      }, 80);
    });
  }

  function closeLightbox() {
    if (!lightboxOpen) return;
    lightboxOpen = false;
    lightbox.classList.remove('is-open');
    html.classList.remove('lightbox-open');
    body.classList.remove('lightbox-open');

    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      if (!lightboxOpen) lightbox.hidden = true;
    }, 320);

    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => showPhoto(currentPhoto - 1));
  lightboxNext.addEventListener('click', () => showPhoto(currentPhoto + 1));

  const backdrop = $('[data-lightbox-close]', lightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  lightboxImg.addEventListener('load', () => {
    lightboxImg.classList.remove('is-loading');
  });
  lightboxImg.addEventListener('error', () => {
    lightboxImg.classList.remove('is-loading');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
      closeMenu(true);
      return;
    }

    if (!lightboxOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPhoto(currentPhoto - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(currentPhoto + 1);
    } else if (event.key === 'Tab') {
      const focusable = $$('button:not([disabled])', lightbox).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* Swipe through photos on touch screens */
  let touchStartX = null;
  let touchStartY = null;
  const swipeArea = $('.lightbox__figure', lightbox) || lightbox;

  swipeArea.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });

  swipeArea.addEventListener('touchend', (event) => {
    if (touchStartX === null || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      showPhoto(currentPhoto + (dx < 0 ? 1 : -1));
    }
    touchStartX = null;
    touchStartY = null;
  }, { passive: true });

  swipeArea.addEventListener('touchcancel', () => {
    touchStartX = null;
    touchStartY = null;
  }, { passive: true });
}());
