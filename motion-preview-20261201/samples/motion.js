(() => {
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const motionButton = document.querySelector('[data-motion-toggle]');
  let paused = false;
  let revealContext;

  function setUpReveal() {
    revealContext?.revert();
    if (paused || reducedMotion.matches || !window.gsap || !window.ScrollTrigger || !window.CustomEase) return;

    gsap.registerPlugin(ScrollTrigger, CustomEase);
    const ease = CustomEase.create('cozyslipReveal', '0.4,0,0.2,1');
    const section = document.querySelector('.reveal');
    revealContext = gsap.context(() => {
      const items = section.querySelectorAll('[data-reveal]');
      const reveal = gsap.fromTo(items, { y: 40, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease,
        paused: true
      });
      ScrollTrigger.create({
        trigger: section.querySelector('.reveal-photo'),
        start: 'top 72%',
        animation: reveal,
        toggleActions: 'play none none reverse'
      });
    }, section);
  }

  function updateMotion() {
    const reduced = reducedMotion.matches;
    if (reduced) delete root.dataset.motion;
    else root.dataset.motion = paused ? 'paused' : 'on';
    motionButton.textContent = reduced ? 'Motion reduced' : paused ? 'Play motion' : 'Pause motion';
    motionButton.disabled = reduced;
    motionButton.hidden = false;
    setUpReveal();
  }
  motionButton.addEventListener('click', () => {
    paused = !paused;
    updateMotion();
  });
  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();

  const poster = document.querySelector('.poster-b');
  const swap = poster.querySelector('[data-poster-swap]');
  const swapTarget = swap.querySelector('.swap-target');
  const resting = swap.querySelector('.portrait-in');
  const extended = swap.querySelector('.portrait-out');
  const hint = poster.querySelector('[data-swap-hint]');
  const status = poster.querySelector('[data-poster-state]');
  let hovering = false;
  let pinned = false;

  function updatePoster() {
    const out = hovering || pinned;
    resting.hidden = out;
    extended.hidden = !out;
    poster.classList.toggle('is-out', out);
    status.textContent = out ? 'Out of frame' : 'In frame';
    swapTarget.setAttribute('aria-pressed', String(pinned));
  }
  swapTarget.hidden = false;
  hint.hidden = false;
  if (!matchMedia('(any-hover: hover)').matches) hint.textContent = 'Tap the poster to switch.';
  swap.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovering = true;
    updatePoster();
  });
  swap.addEventListener('pointerleave', () => {
    hovering = false;
    updatePoster();
  });
  swapTarget.addEventListener('click', () => {
    pinned = !pinned;
    updatePoster();
  });

  const gallery = document.querySelector('[data-gallery]');
  const slides = [...gallery.querySelectorAll('.gallery-image')];
  const captions = ['The serving pouch and cup', 'On the desk', 'A closer look at the fruit'];
  const caption = gallery.querySelector('[data-gallery-caption]');
  const counter = gallery.querySelector('[data-gallery-count]');
  const announcement = gallery.querySelector('[data-gallery-announcement]');
  let slideIndex = 0;
  let galleryVisible = false;
  let nextTime = 0;

  function showSlide(index, announce = false) {
    slideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      const current = position === slideIndex;
      slide.classList.toggle('is-current', current);
      slide.setAttribute('aria-hidden', String(!current));
    });
    caption.textContent = captions[slideIndex];
    counter.textContent = `${slideIndex + 1} / ${slides.length}`;
    if (announce) announcement.textContent = `Image ${slideIndex + 1} of ${slides.length}. ${captions[slideIndex]}.`;
  }
  gallery.querySelector('[data-gallery-controls]').hidden = false;
  gallery.querySelectorAll('[data-gallery-step]').forEach((button) => {
    button.addEventListener('click', () => {
      nextTime = 0;
      showSlide(slideIndex + Number(button.dataset.galleryStep), true);
    });
  });
  new IntersectionObserver(([entry]) => {
    galleryVisible = entry.isIntersecting;
    nextTime = 0;
  }, { threshold: 0.25 }).observe(gallery);
  setInterval(() => {
    if (paused || reducedMotion.matches || document.hidden || !galleryVisible ||
        gallery.matches(':hover, :focus-within')) {
      nextTime = 0;
      return;
    }
    if (!nextTime) nextTime = performance.now() + 5200;
    if (performance.now() < nextTime) return;

    const next = (slideIndex + 1) % slides.length;
    if (!slides[next].complete || !slides[next].naturalWidth) return;
    showSlide(next);
    nextTime = performance.now() + 5200;
  }, 100);

  const track = document.querySelector('[data-card-track]');
  const cards = [...track.children];
  const previousCard = document.querySelector('[data-cards-step="-1"]');
  const nextCard = document.querySelector('[data-cards-step="1"]');
  document.querySelector('[data-card-controls]').hidden = false;

  function updateCardButtons() {
    previousCard.disabled = track.scrollLeft < 2;
    nextCard.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  }
  function scrollCards(direction) {
    const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    track.scrollBy({ left: direction * step, behavior: reducedMotion.matches || paused ? 'instant' : 'smooth' });
  }
  previousCard.addEventListener('click', () => scrollCards(-1));
  nextCard.addEventListener('click', () => scrollCards(1));
  track.addEventListener('scroll', updateCardButtons, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    scrollCards(event.key === 'ArrowRight' ? 1 : -1);
  });
  new ResizeObserver(updateCardButtons).observe(track);
  updateCardButtons();

  const reviews = document.querySelector('[data-reviews]');
  const reviewsButton = reviews.querySelector('[data-reviews-toggle]');
  const reviewsWindow = reviews.querySelector('.reviews-window');
  const reviewsTrack = reviews.querySelector('.rev-marquee-track');
  const reviewsSet = reviewsTrack.firstElementChild;
  const repeatedReviews = reviewsSet.cloneNode(true);
  repeatedReviews.setAttribute('aria-hidden', 'true');
  reviewsTrack.append(repeatedReviews);
  const reviewsSpeed = 30;
  let reviewsPaused = false;

  function updateReviewsDuration() {
    const loopDistance = reviewsSet.getBoundingClientRect().width;
    reviewsTrack.style.setProperty('--reviews-duration', `${loopDistance / reviewsSpeed}s`);
  }

  function updateReviews() {
    const reduced = reducedMotion.matches;
    reviews.toggleAttribute('data-reviews-ready', !reduced);
    reviews.toggleAttribute('data-reviews-paused', reviewsPaused);
    reviewsWindow.tabIndex = reduced ? 0 : -1;
    reviewsButton.disabled = reduced;
    reviewsButton.setAttribute('aria-pressed', String(reviewsPaused || reduced));
  }

  reviewsButton.addEventListener('click', () => {
    reviewsPaused = !reviewsPaused;
    updateReviews();
  });
  reducedMotion.addEventListener('change', updateReviews);
  new IntersectionObserver(([entry]) => {
    reviews.toggleAttribute('data-reviews-visible', entry.isIntersecting);
  }).observe(reviewsWindow);
  document.addEventListener('visibilitychange', () => {
    reviews.toggleAttribute('data-reviews-background', document.hidden);
  });
  updateReviewsDuration();
  new ResizeObserver(updateReviewsDuration).observe(reviewsSet, { box: 'border-box' });
  reviewsButton.hidden = false;
  updateReviews();
})();
