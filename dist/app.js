const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const dialog = document.querySelector('.section-dialog');
const portraitFrame = document.querySelector('.portrait-frame');
const primaryButton = document.querySelector('.primary-button');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const upcomingSections = {
  education: { title: 'A continuing journey.', description: 'The education section is coming soon. Hridita’s studies and learning journey will be shared here.' },
};

const desktopNav = document.querySelector('.desktop-nav');
desktopNav.addEventListener('pointermove', (event) => {
  const bounds = desktopNav.getBoundingClientRect();
  desktopNav.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
  desktopNav.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
});
desktopNav.addEventListener('pointerleave', () => desktopNav.style.setProperty('--spotlight-away', '1'));
desktopNav.addEventListener('pointerenter', () => desktopNav.style.setProperty('--spotlight-away', '0'));

primaryButton.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse') return;
  const bounds = primaryButton.getBoundingClientRect();
  primaryButton.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
  primaryButton.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
});
primaryButton.addEventListener('pointerleave', () => {
  primaryButton.style.setProperty('--glow-x', '50%');
  primaryButton.style.setProperty('--glow-y', '50%');
});

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  mobileNav.hidden = true;
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mobileNav.hidden = isOpen;
});

mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 681px)').addEventListener('change', closeMenu);

let dialogOpener;
document.querySelectorAll('[data-section]').forEach((button) => {
  button.addEventListener('click', () => {
    const content = upcomingSections[button.dataset.section];
    dialogOpener = mobileNav.contains(button) ? menuToggle : button;
    closeMenu();
    document.querySelector('#dialog-title').textContent = content.title;
    document.querySelector('#dialog-description').textContent = content.description;
    dialog.showModal();
    document.body.classList.add('modal-open');
  });
});

document.querySelectorAll('.dialog-close, .dialog-return').forEach((button) => {
  button.addEventListener('click', () => dialog.close());
});
dialog.addEventListener('click', (event) => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  dialogOpener?.focus();
});

portraitFrame.addEventListener('pointermove', (event) => {
  if (reducedMotion.matches || event.pointerType !== 'mouse') return;
  const rect = portraitFrame.getBoundingClientRect();
  portraitFrame.style.setProperty('--portrait-x', `${((event.clientX - rect.left) / rect.width - 0.5) * 7}px`);
  portraitFrame.style.setProperty('--portrait-y', `${((event.clientY - rect.top) / rect.height - 0.5) * 5}px`);
});
portraitFrame.addEventListener('pointerleave', () => {
  portraitFrame.style.setProperty('--portrait-x', '0px');
  portraitFrame.style.setProperty('--portrait-y', '0px');
});
