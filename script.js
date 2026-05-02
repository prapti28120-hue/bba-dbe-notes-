/* ============================================
   DBE NOTES — APP SCRIPT
   ============================================ */

(function () {
  'use strict';

  /* -------- Theme toggle (light/dark) -------- */
  const THEME_KEY = 'dbe-theme';
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) { /* ignore */ }
  }

  function initTheme() {
    let saved;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) { saved = null; }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  initTheme();

  /* -------- Mobile nav toggle -------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    // Close on link click (mobile UX)
    mobileNav.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* -------- Active nav highlighting -------- */
  const currentPage = document.body.dataset.page;
  if (currentPage) {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      if (el.dataset.nav === currentPage) {
        el.classList.add('is-active');
        el.setAttribute('aria-current', 'page');
      }
    });
  }

  /* -------- Smooth scroll for in-page anchors -------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* -------- Subject search (term1) -------- */
  const searchInput = document.getElementById('subjectSearch');
  const subjectGrid = document.getElementById('subjectGrid');
  const emptyState = document.getElementById('emptyState');

  if (searchInput && subjectGrid) {
    const cards = Array.from(subjectGrid.querySelectorAll('.subject-card'));

    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      let visible = 0;

      cards.forEach((card) => {
        const haystack = (
          (card.dataset.subject || '') + ' ' +
          (card.querySelector('.card-title')?.textContent || '') + ' ' +
          (card.querySelector('.card-desc')?.textContent || '')
        ).toLowerCase();

        const match = haystack.includes(q);
        card.style.display = match ? '' : 'none';
        if (match) visible++;
      });

      if (emptyState) emptyState.hidden = visible !== 0;
    });
  }

  /* -------- Footer year -------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();