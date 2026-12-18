// Shared interactions across Adolf's portfolio pages
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
    }));
  }
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold: .12});
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add('visible'));

  const modal = document.querySelector('.modal');
  if (modal) {
    const modalImg = modal.querySelector('img');
    const close = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); modalImg.src = ''; };
    document.querySelectorAll('[data-full-image]').forEach(item => item.addEventListener('click', () => {
      modalImg.src = item.dataset.fullImage || item.querySelector('img').src;
      modalImg.alt = item.querySelector('img').alt;
      modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    }));
    modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-modal-close]')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
