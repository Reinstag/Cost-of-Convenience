/* ============================================================
   THE COST OF CONVENIENCE — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- NAV: scroll shadow --- */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --- NAV: mobile toggle --- */
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
    document.addEventListener('click', (e) => {
      if (nav && !nav.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
      }
    });
  }

  /* --- NAV: highlight active page --- */
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* --- SMOOTH SCROLL for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 70;
        window.scrollTo({ top: target.offsetTop - offset - 16, behavior: 'smooth' });
      }
    });
  });

  /* --- INTERSECTION OBSERVER: fade-in animations --- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll(
    '.fade-in, .stagger-children, .card, .perspective-card, ' +
    '.blog-card-wrap, .quote-card, .insight-tile, .stat-tile, ' +
    '.evidence-box, .pull-quote, .blog-post, .citation-item, ' +
    '.chart-placeholder, .brain-placeholder'
  ).forEach(el => {
    if (!el.classList.contains('fade-in') && !el.classList.contains('stagger-children')) {
      el.classList.add('fade-in');
    }
    io.observe(el);
  });

  /* --- CHECKLIST: interactive check toggle --- */
  document.querySelectorAll('.checklist li').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      item.classList.toggle('checked');
      const icon = item.querySelector('.check-icon');
      if (icon) {
        if (item.classList.contains('checked')) {
          icon.style.background = 'var(--green)';
          icon.textContent = '✓';
        } else {
          icon.style.background = 'var(--blue)';
          icon.textContent = item.dataset.num || '?';
        }
      }
    });
  });

  /* --- CHECKLIST: assign numbers --- */
  document.querySelectorAll('.checklist li').forEach((item, i) => {
    const icon = item.querySelector('.check-icon');
    if (icon) {
      icon.textContent = i + 1;
      item.dataset.num = i + 1;
    }
  });

  /* --- CURRENT YEAR in footer --- */
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

});
