const galleryPanels = [...document.querySelectorAll('.accordion-gallery-panel')];
const galleryViewAll = document.querySelector('.accordion-gallery-view-all');
const galleryPrefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.accordion-gallery-view-all, .about-detail-button').forEach((button) => {
  button.addEventListener('pointermove', (event) => {
    const bounds = button.getBoundingClientRect();
    button.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
    button.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
  });
});

function activateGalleryPanel(panel) {
  galleryPanels.forEach((item) => {
    const active = item === panel;
    item.classList.toggle('is-active', active);
    item.querySelector('.accordion-gallery-toggle')?.setAttribute('aria-pressed', String(active));
  });
}

galleryPanels.forEach((panel) => {
  const toggle = panel.querySelector('.accordion-gallery-toggle');
  panel.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') activateGalleryPanel(panel);
  });

  panel.addEventListener('focusin', () => activateGalleryPanel(panel));
  toggle?.addEventListener('click', () => activateGalleryPanel(panel));

  panel.addEventListener('pointermove', (event) => {
    if (galleryPrefersReducedMotion || event.pointerType === 'touch') return;
    const bounds = panel.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    panel.style.setProperty('--gallery-x', `${offsetX * -16}px`);
    panel.style.setProperty('--gallery-y', `${offsetY * -12}px`);
  });

  panel.addEventListener('pointerleave', () => {
    panel.style.setProperty('--gallery-x', '0px');
    panel.style.setProperty('--gallery-y', '0px');
  });
});
