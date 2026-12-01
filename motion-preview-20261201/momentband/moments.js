'use strict';

const moments = document.querySelector('.moments');
const stack = moments.querySelector('.bands');
const bands = [...stack.querySelectorAll('.band')];
const triggers = bands.map((band) => band.querySelector('.band-trigger'));
const products = bands.map((band) => band.querySelector('.product'));
const rotation = moments.querySelector('.rotation');
const motionNote = moments.querySelector('.motion-preference');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const interval = 3000;

let active = 0;
let lastOpen = active;
let openedByPreview = false;
let rotationEnabled = true;
let hovering = false;
let hoverBand = null;
let pointerTrigger = null;
let stackInView = false;
let timer;

function scheduleRotation() {
  clearTimeout(timer);
  if (!rotationEnabled || reducedMotion.matches || hovering ||
      moments.contains(document.activeElement) || !stackInView || document.hidden) {
    return;
  }

  timer = setTimeout(() => {
    openBand((lastOpen + 1) % bands.length);
  }, interval);
}

function openBand(index, preview = false) {
  if (index === active) return;

  if (active !== -1) {
    bands[active].classList.remove('is-open');
    triggers[active].setAttribute('aria-expanded', 'false');
    products[active].inert = true;
  }

  active = index;
  openedByPreview = preview;
  if (active !== -1) {
    bands[active].classList.add('is-open');
    triggers[active].setAttribute('aria-expanded', 'true');
    products[active].inert = false;
    lastOpen = active;
  }

  scheduleRotation();
}

function updateSwitch() {
  const reduce = reducedMotion.matches;
  rotation.disabled = reduce;
  rotation.setAttribute('aria-checked', String(rotationEnabled && !reduce));
  motionNote.hidden = !reduce;
  if (reduce) rotation.setAttribute('aria-describedby', motionNote.id);
  else rotation.removeAttribute('aria-describedby');
  scheduleRotation();
}

rotation.addEventListener('click', () => {
  rotationEnabled = !rotationEnabled;
  updateSwitch();
});

for (const [index, trigger] of triggers.entries()) {
  trigger.addEventListener('focus', () => {
    if (pointerTrigger !== trigger) openBand(index, true);
  });
  trigger.addEventListener('click', (event) => {
    pointerTrigger = null;
    if (active === index && openedByPreview && event.detail > 0) {
      openedByPreview = false;
      return;
    }
    openBand(active === index ? -1 : index);
  });
}

// A pointer press can focus the button before click. Wait for click so the target stays put.
document.addEventListener('pointerdown', (event) => {
  pointerTrigger = event.target.closest('.band-trigger');
}, { capture: true });
document.addEventListener('pointercancel', () => { pointerTrigger = null; });
document.addEventListener('keydown', () => { pointerTrigger = null; }, { capture: true });

moments.addEventListener('pointerenter', (event) => {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  hovering = true;
  scheduleRotation();
});

moments.addEventListener('pointerleave', (event) => {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  hovering = false;
  hoverBand = null;
  scheduleRotation();
});

// Track a moved pointer so shifting band edges do not open a neighbor by themselves.
moments.addEventListener('pointermove', (event) => {
  if (!hovering || (event.pointerType !== 'mouse' && event.pointerType !== 'pen')) return;
  const band = event.target.closest('.band');
  if (band === hoverBand) return;
  hoverBand = band;
  if (band) openBand(bands.indexOf(band), true);
});

moments.addEventListener('focusin', scheduleRotation);
moments.addEventListener('focusout', () => queueMicrotask(scheduleRotation));
moments.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || active === -1) return;
  event.preventDefault();
  openBand(-1);
});

const visibilityObserver = new IntersectionObserver(([entry]) => {
  stackInView = entry.isIntersecting;
  scheduleRotation();
}, { threshold: 0.01 });
visibilityObserver.observe(stack);

document.addEventListener('visibilitychange', scheduleRotation);
reducedMotion.addEventListener('change', updateSwitch);
updateSwitch();
