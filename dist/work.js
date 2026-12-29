const chromaCards = [...document.querySelectorAll('.chroma-card')];

function placeSpotlight(card, clientX, clientY) {
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--spot-x', `${clientX - bounds.left}px`);
  card.style.setProperty('--spot-y', `${clientY - bounds.top}px`);
}

function setExpandedCard(selectedCard) {
  const selectedTrigger = selectedCard.querySelector('.chroma-card-trigger');
  const shouldOpen = selectedTrigger.getAttribute('aria-pressed') !== 'true';

  chromaCards.forEach((card) => {
    const trigger = card.querySelector('.chroma-card-trigger');
    const isOpen = card === selectedCard && shouldOpen;
    const name = card.querySelector('.chroma-card-caption strong')?.innerText.trim().replace(/\s+/g, ' ') || 'project';
    trigger.setAttribute('aria-pressed', String(isOpen));
    trigger.setAttribute('aria-label', `${name}, ${isOpen ? 'close' : 'open'} project details`);
    card.querySelector('.chroma-card-details')?.setAttribute('aria-hidden', String(!isOpen));
    card.classList.toggle('is-expanded', isOpen);
    if (isOpen) card.classList.add('is-spotlit');
    else if (!card.matches(':hover, :focus-within')) card.classList.remove('is-spotlit');
  });
}

chromaCards.forEach((card) => {
  const trigger = card.querySelector('.chroma-card-trigger');

  card.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') card.classList.add('is-spotlit');
  });

  card.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'touch') placeSpotlight(card, event.clientX, event.clientY);
  });

  card.addEventListener('pointerleave', () => {
    if (trigger.getAttribute('aria-pressed') !== 'true' && !card.matches(':focus-within')) card.classList.remove('is-spotlit');
  });

  card.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') placeSpotlight(card, event.clientX, event.clientY);
  });

  card.addEventListener('focusin', () => {
    const bounds = card.getBoundingClientRect();
    placeSpotlight(card, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
    card.classList.add('is-spotlit');
  });

  card.addEventListener('focusout', (event) => {
    if (!card.contains(event.relatedTarget) && trigger.getAttribute('aria-pressed') !== 'true' && !card.matches(':hover')) card.classList.remove('is-spotlit');
  });

  trigger.addEventListener('click', () => setExpandedCard(card));
  card.querySelector('.chroma-detail-dismiss')?.addEventListener('click', () => {
    setExpandedCard(card);
    trigger.focus();
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const expanded = chromaCards.find((card) => card.querySelector('.chroma-card-trigger')?.getAttribute('aria-pressed') === 'true');
  if (!expanded) return;
  setExpandedCard(expanded);
  expanded.querySelector('.chroma-card-trigger')?.focus();
});
