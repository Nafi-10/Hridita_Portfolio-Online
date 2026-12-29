(() => {
  'use strict';

  const section = document.querySelector('.education-section');
  if (!section) return;

  const reveals = section.querySelectorAll('.education-entry, .expertise-item, .practice-record-grid article');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach((item, index) => {
      item.classList.add('education-reveal-ready');
      item.style.setProperty('--education-delay', `${Math.min(index % 4, 3) * 70}ms`);
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
    reveals.forEach((item) => observer.observe(item));
  }

  section.querySelectorAll('.expertise-item').forEach((item) => {
    item.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const bounds = item.getBoundingClientRect();
      item.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
      item.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
    });
  });
})();
