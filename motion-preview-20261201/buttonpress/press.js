const button = document.querySelector('#buy');
const status = document.querySelector('#cart-status');
const pressTime = Number.parseFloat(getComputedStyle(button).getPropertyValue('--press-time'));

let pointerId;
let pressStarted;
let releaseTimer;
let items = 0;

function clearTouchPress() {
  window.clearTimeout(releaseTimer);
  button.removeAttribute('data-pressed');
}

button.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' || !event.isPrimary || event.button !== 0 || button.disabled) return;

  clearTouchPress();
  pointerId = event.pointerId;
  pressStarted = performance.now();
  button.dataset.touch = '';
  button.dataset.pressed = '';
});

button.addEventListener('pointerup', (event) => {
  if (event.pointerId !== pointerId) return;

  pointerId = undefined;
  // A short tap still gets time to complete the downstroke.
  const remaining = Math.max(0, pressTime - (performance.now() - pressStarted));
  releaseTimer = window.setTimeout(clearTouchPress, remaining);
});

function cancelTouchPress(event) {
  if (event.pointerId !== pointerId) return;

  pointerId = undefined;
  clearTouchPress();
}

button.addEventListener('pointercancel', cancelTouchPress);
button.addEventListener('lostpointercapture', cancelTouchPress);
function restoreMouseHover(event) {
  if (event.pointerType === 'mouse') button.removeAttribute('data-touch');
}

button.addEventListener('pointerenter', restoreMouseHover);
button.addEventListener('pointermove', restoreMouseHover);

button.addEventListener('keydown', (event) => {
  if (event.key === ' ' || event.key === 'Enter') button.dataset.keyHeld = '';
});

button.addEventListener('keyup', (event) => {
  if (event.key === ' ' || event.key === 'Enter') button.removeAttribute('data-key-held');
});

button.addEventListener('blur', () => button.removeAttribute('data-key-held'));

button.addEventListener('click', () => {
  items += 1;
  status.textContent = `Demo cart · ${items} ${items === 1 ? 'item' : 'items'}`;
});
