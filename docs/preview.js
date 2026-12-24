(() => {
  const dialog = document.querySelector('#game-preview');
  if (!dialog?.showModal) return; // Detail links still work without the dialog.
  // Resolve once, before preview and genre routes change the document URL.
  const site = new URL(document.documentElement.dataset.root || './', location.href);
  const find = (selector) => dialog.querySelector(selector);
  const image = find('#preview-image');
  const play = find('#preview-play');
  const save = find('#preview-save');
  const copy = find('#preview-copy');
  const manual = find('#preview-manual');
  const engagement = find('#preview-engagement');
  const number = new Intl.NumberFormat('uz-UZ');
  let opener;
  let resetCopy;
  let directUrl = '';

  function clearCopy() {
    clearTimeout(resetCopy);
    copy.querySelector('span').textContent = 'Nusxalash';
    manual.hidden = true;
  }

  function showEngagement({ network, likes, views, observed }) {
    const isPost = network === 'x';
    engagement.hidden = (!isPost && network !== 'yc') || !likes || !observed;
    if (engagement.hidden) return;
    const count = (value, unit) => `${number.format(value)}\u00a0${unit}`;
    const stats = [isPost ? 'X yozuvi' : 'YC sahifasi'];
    if (isPost && views) stats.push(count(views, 'marta ko‘rilgan'));
    stats.push(count(likes, 'ta yoqtirish'));
    engagement.querySelector('span').textContent = stats.join(' · ');
    const date = engagement.querySelector('time');
    date.dateTime = observed;
    date.textContent = `Sana — ${observed} UTC`;
  }

  function showPreview(game, trigger, canReroll = false) {
    clearCopy();
    const random = trigger.id === 'surprise';
    dialog.toggleAttribute('data-random', random);
    find('#reroll').hidden = !canReroll;
    const { slug, genre, model, inputs, previewLabel } = game.dataset;
    const name = game.querySelector('h3').textContent;
    const source = game.querySelector('.meta a');
    const heart = game.querySelector('.save');
    const src = game.querySelector('.shot img')?.getAttribute('src');
    const kind = previewLabel || 'O‘yin surati';
    find('#preview-kind').textContent = src ? kind : 'Batafsil';
    image.parentElement.hidden = !src;
    if (src) {
      image.alt = `${kind} — ${name}`;
      image.src = src;
    } else {
      image.removeAttribute('src');
      image.alt = '';
    }
    find('#preview-title').textContent = name;
    find('#preview-genre').textContent = genre;
    find('#preview-model').textContent = model;
    find('#preview-maker').replaceChildren(...game.querySelector('.credit').cloneNode(true).childNodes);
    find('#preview-source').href = source.href;
    find('#preview-source').title = source.title;
    const credits = find('#preview-credits');
    credits.href = new URL(`licenses.html#art-${slug}`, site).href;
    credits.querySelector('span').textContent = src || game.dataset.cover ? 'Rasm manbasi' : 'Manbalar';
    const details = new URL(`game/${slug}/`, site);
    if (new URLSearchParams(location.search).has('theme')) {
      details.searchParams.set('theme', document.documentElement.dataset.theme);
    }
    find('#preview-page').href = details.href;
    const access = find('#preview-access');
    access.hidden = !game.dataset.access;
    access.textContent = game.dataset.access || '';
    find('#preview-description').textContent = game.querySelector('.desc').textContent;
    find('#preview-controls').hidden = !inputs;
    find('#preview-controls span').textContent = inputs || '';
    directUrl = game.dataset.destination;
    const action = game.dataset.action || 'O‘ynash';
    play.querySelector('span').textContent = action;
    play.href = new URL(`play/${slug}/`, site).href;
    play.rel = 'nofollow noopener';
    play.setAttribute('aria-label', `${action} — ${name} yangi varaqda ochiladi`);
    find('.preview-destination span').textContent = new URL(directUrl).hostname;
    showEngagement(game.dataset);
    save.dataset.bookmark = slug;
    save.title = heart.title;
    save.setAttribute('aria-label', `Saqlash — ${ name}`);
    save.setAttribute('aria-pressed', heart.getAttribute('aria-pressed'));
    save.querySelector('span').textContent = save.getAttribute('aria-pressed') === 'true' ? 'Saqlandi' : 'Saqlash';
    opener = trigger;
    dialog.dispatchEvent(new CustomEvent('previewing', {
      detail: { slug, random, hero: Boolean(trigger.dataset.preview) },
    }));
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  dialog.addEventListener('showgame', ({ detail }) => {
    showPreview(detail.game, detail.trigger, detail.canReroll);
  });
  image.addEventListener('error', () => {
    if (!image.hasAttribute('src')) return;
    image.parentElement.hidden = true;
    find('#preview-kind').textContent = 'Rasm mavjud emas';
  });
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const trigger = event.target.closest('#catalog .launch, [data-preview]');
    if (!trigger) return;
    const slug = trigger.dataset.preview;
    const game = slug ? document.querySelector(`#catalog [data-slug="${CSS.escape(slug)}"]`) : trigger.closest('.game');
    if (!game) return;
    event.preventDefault();
    showPreview(game, trigger);
  });

  copy.addEventListener('click', async () => {
    const url = directUrl;
    try {
      await navigator.clipboard.writeText(url);
      if (!dialog.open || directUrl !== url) return;
      manual.hidden = true;
      copy.querySelector('span').textContent = 'Nusxalandi!';
      clearTimeout(resetCopy);
      resetCopy = setTimeout(() => { copy.querySelector('span').textContent = 'Nusxalash'; }, 2000);
    } catch {
      // Copy can be unavailable on a local file, or denied by the browser.
      if (!dialog.open || directUrl !== url) return;
      manual.hidden = false;
      const input = manual.querySelector('input');
      input.value = url;
      dialog.scrollTop = 0;
      input.focus();
      input.select();
    }
  });
  find('#preview-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    clearCopy();
    // A game removed from Favorites may no longer have a visible card.
    const target = opener?.getClientRects().length ? opener : document.querySelector('#explore');
    target?.focus({ preventScroll: true });
  });
})();
