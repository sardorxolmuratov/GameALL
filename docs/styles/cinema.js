// Arrows are always the six editorial slides. Shuffle is handled by the catalogue.
(() => {
  const showcase = document.querySelector('.showcase') || document.querySelector('#layout-cinema').content.querySelector('.showcase');
  const panels = [...(showcase?.querySelectorAll('.feature') || [])];
  const deck = showcase?.querySelector('.deck');
  if (!deck) return;

  function bindFeature(panel, slug) {
    const selector = `[data-slug="${CSS.escape(slug)}"]`;
    const card = document.querySelector(`#catalog ${selector}`) ||
      document.querySelector('#other-genres')?.content.querySelector(selector);
    if (!card) return;
    const name = card.querySelector('h3').textContent;
    panel.setAttribute('aria-label', name);
    const image = panel.querySelector('.key-art');
    image.classList.toggle('poster', Boolean(card.dataset.cover));
    image.src = card.dataset.cover || card.querySelector('.shot img').getAttribute('src');
    image.alt = `${name} — ${card.dataset.genre} rasmi`;
    panel.querySelector('.eyebrow span').textContent = card.dataset.genre;
    panel.querySelector('.blurb').textContent = card.querySelector('.desc').textContent;

    // Use the same line breaks and width estimate as the genre spotlight.
    const heading = panel.querySelector('h2');
    const parts = name.match(/^(.+?)( · |: )(.+)$/) || name.match(/^(.{4,}?)( )(.+)$/);
    const lead = parts ? parts[1] : name;
    heading.textContent = lead;
    heading.style.setProperty('--letters', lead.replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu, 'XX').length);
    if (parts) {
      const separator = document.createElement('span');
      const subtitle = document.createElement('span');
      separator.className = 'sr';
      separator.textContent = parts[2];
      subtitle.textContent = parts[3];
      heading.append(separator, subtitle);
    }

    const preview = panel.querySelector('.feature-preview');
    preview.dataset.preview = slug;
    preview.setAttribute('aria-label', `Ko‘rish — ${ name}`);
    const play = panel.querySelector('.feature-play');
    const action = card.dataset.action || 'O‘ynash';
    play.href = `${document.documentElement.dataset.root || './'}play/${slug}/`;
    play.querySelector('span').textContent = action;
    play.toggleAttribute('data-alternate', Boolean(card.dataset.action));
    play.setAttribute('aria-label', `${action} — ${name} yangi varaqda ochiladi`);
    const save = panel.querySelector('.feature-save');
    save.dataset.bookmark = slug;
    save.setAttribute('aria-label', `Saqlash — ${ name}`);
  }

  // Take five successive turns across genres, moving to the next title
  // each time we revisit one. Monday UTC starts a new week on page load.
  // Settle the five hidden slides before app.js binds artwork and favorites.
  const groups = JSON.parse(showcase.dataset.weekly || '[]');
  if (groups.length) {
    const week = Math.floor((Date.now() - Date.UTC(1970, 0, 5)) / 604800000);
    const rotating = panels.slice(1);
    const picks = new Set();
    for (let i = 0; i < rotating.length; i++) {
      const turn = week * rotating.length + i;
      const group = groups[turn % groups.length];
      picks.add(group[Math.floor(turn / groups.length) % group.length]);
    }
    // Small or uneven pools can leave vacancies. Fill them without repeats.
    for (const slug of groups.flat()) picks.add(slug);
    for (const panel of rotating) picks.add(panel.querySelector('[data-bookmark]').dataset.bookmark);
    const slugs = [...picks];
    rotating.forEach((panel, index) => bindFeature(panel, slugs[index]));
  }

  const slides = showcase.querySelector('.panels');
  const toggle = deck.querySelector('[data-autoplay]');
  const pick = document.querySelector('#genre-template').content.firstElementChild;
  const pickLive = pick.querySelector('[aria-live]');
  const pickDeck = deck.cloneNode(false);
  const preload = new Image();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  let current = 0;
  let nextPick;
  let paused;
  let hovered;
  let timer;

  function canPlay() {
    const area = nextPick ? pick : showcase;
    const root = document.documentElement;
    return root.dataset.theme === 'cinema' && area.isConnected &&
      (nextPick || (!slides.hidden && !root.classList.contains('in-genre'))) &&
      visible.has(nextPick ? pick : slides) && !paused && hovered !== area && !document.hidden &&
      !area.querySelector(':focus-visible:not([data-autoplay])') &&
      !document.querySelector('dialog[open], #theme-panel:not([hidden])');
  }

  // One timer and one pause button follow the active Cinema spotlight.
  function schedule() {
    clearTimeout(timer);
    const running = canPlay();
    slides.setAttribute('aria-live', running && !nextPick ? 'off' : 'polite');
    pickLive.setAttribute('aria-live', running && nextPick ? 'off' : 'polite');
    if (!running) return;
    if (nextPick) {
      const cover = nextPick.dataset.cover;
      if (cover && preload.getAttribute('src') !== cover) preload.src = cover;
    } else {
      const next = panels[(current + 1) % panels.length].querySelector('.key-art');
      if (next) next.loading = 'eager';
    }
    timer = setTimeout(() => {
      if (!canPlay()) return;
      if (nextPick) pick.dispatchEvent(new Event('advancepick'));
      else step(1);
    }, 5000);
  }

  function setPaused(value) {
    paused = value;
    toggle.title = paused ? 'Namoyishni boshlash' : 'Namoyishni to‘xtatish';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
    schedule();
  }

  // A genre switch reuses the same pick element, so even if its visibility
  // never changes, each new selection gets a full five seconds.
  pick.addEventListener('pickchange', event => {
    nextPick = event.detail;
    if (nextPick && toggle.parentElement !== pickDeck) {
      pickDeck.append(toggle);
      pick.append(pickDeck);
    } else if (!nextPick && toggle.parentElement === pickDeck) {
      deck.querySelector('[data-step]').before(toggle);
      pickDeck.remove();
    }
    schedule();
  });
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .25) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    schedule();
  }, { threshold: .25 });
  observer.observe(slides);
  observer.observe(pick);
  toggle.addEventListener('click', () => setPaused(!paused));
  reducedMotion.addEventListener('change', () => setPaused(reducedMotion.matches));
  // Track real mouse targets. Replacing a slide or the play/pause icon can
  // remove the old target before it sends a pointerleave event.
  function onPointer(event) {
    if (event.pointerType !== 'mouse') return;
    const area = event.type === 'pointerover' ? event.target.closest('.showcase, #genre-pick') : null;
    if (area === hovered) return;
    hovered = area;
    schedule();
  }
  document.addEventListener('pointerover', onPointer);
  document.addEventListener('pointerleave', onPointer);
  document.addEventListener('themechange', () => {
    hovered = null;
    schedule();
  });
  for (const area of [showcase, pick]) {
    area.addEventListener('focusin', schedule);
    area.addEventListener('focusout', () => queueMicrotask(schedule));
  }
  document.addEventListener('visibilitychange', schedule);
  const overlays = new MutationObserver(schedule);
  for (const overlay of document.querySelectorAll('dialog, #theme-panel')) {
    overlays.observe(overlay, { attributeFilter: ['open', 'hidden'] });
  }

  function select(index) {
    panels[current].hidden = true;
    current = (index + panels.length) % panels.length;
    panels[current].hidden = false;
    deck.querySelector('#current').textContent = String(current + 1).padStart(2, '0');
    deck.style.setProperty('--progress', (current + 1) / panels.length);
    schedule();
  }
  function step(delta) {
    select(current + delta);
    showcase.dispatchEvent(new Event('featurechange'));
  }
  for (const button of deck.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => {
      button.focus({ preventScroll: true });
      step(Number(button.dataset.step));
    });
  }
  deck.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  });
  showcase.addEventListener('restorefeature', (event) => {
    const index = panels.findIndex((panel) => panel.querySelector('[data-bookmark]').dataset.bookmark === event.detail);
    if (index !== -1) select(index);
  });
  setPaused(reducedMotion.matches);
  select(0);
})();
