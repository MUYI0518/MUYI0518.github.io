const cards = [...document.querySelectorAll('.product-card')].map((element) => ({
  element,
  reveal: element.querySelector('.reveal'),
  offer: element.querySelector('.offer'),
  add: element.querySelector('.add-button'),
  feedback: element.querySelector('.add-feedback'),
  name: element.querySelector('h2').textContent,
  hovered: false,
  keyboard: false,
  feedbackTimer: 0,
}));

const count = document.querySelector('#cart-count');
const status = document.querySelector('#cart-status');
let quantity = 0;
let tappedCard = null;

function update(card) {
  const open = card.hovered || card.keyboard || tappedCard === card;

  if (!open && card.offer.contains(document.activeElement)) {
    document.activeElement.blur();
  }

  card.element.classList.toggle('is-open', open);
  card.reveal.setAttribute('aria-expanded', String(open));
  card.offer.inert = !open;
}

function setTappedCard(card) {
  const previous = tappedCard;
  tappedCard = card;
  if (previous) update(previous);
  if (card && card !== previous) update(card);
}

function dismiss(card) {
  if (card.offer.contains(document.activeElement)) {
    card.reveal.focus({ preventScroll: true });
  }

  card.hovered = false;
  card.keyboard = false;
  if (tappedCard === card) setTappedCard(null);
  update(card);
}

for (const card of cards) {
  card.reveal.hidden = false;

  card.element.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    card.hovered = true;
    update(card);
  });

  card.element.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    card.hovered = false;
    update(card);
  });

  card.element.addEventListener('pointerdown', () => {
    if (!card.keyboard) return;
    card.keyboard = false;
    update(card);
  });

  card.element.addEventListener('focusin', (event) => {
    if (!event.target.matches(':focus-visible')) return;
    card.keyboard = true;
    update(card);
  });

  card.element.addEventListener('focusout', (event) => {
    if (card.element.contains(event.relatedTarget)) return;
    card.keyboard = false;
    update(card);
  });

  card.reveal.addEventListener('click', (event) => {
    if (event.detail === 0) {
      if (card.reveal.getAttribute('aria-expanded') === 'true') {
        dismiss(card);
      } else {
        card.keyboard = true;
        update(card);
      }
      return;
    }

    if (event.pointerType === 'mouse' || (!event.pointerType && card.hovered)) return;
    setTappedCard(tappedCard === card ? null : card);
  });

  card.add.addEventListener('click', (event) => {
    if (card.offer.inert) return;
    const isMoving = card.offer.getAnimations().some((animation) => animation.pending || animation.playState === 'running');
    if (event.detail > 0 && isMoving) return;

    quantity += 1;
    count.textContent = quantity;
    status.textContent = `${card.name} added. Demo cart has ${quantity} ${quantity === 1 ? 'item' : 'items'}.`;
    card.feedback.textContent = 'Added to demo cart';
    clearTimeout(card.feedbackTimer);
    card.feedbackTimer = setTimeout(() => {
      card.feedback.textContent = '';
    }, 1500);
  });
}

document.addEventListener('click', (event) => {
  if (tappedCard && !tappedCard.element.contains(event.target)) {
    setTappedCard(null);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  for (const card of cards) {
    if (card.element.classList.contains('is-open')) dismiss(card);
  }
});
