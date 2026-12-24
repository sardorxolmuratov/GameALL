// The HTML contains the whole directory. Only enhance it once the controls work.
(() => {
  const $ = (selector) => document.querySelector(selector);
  const root = document.documentElement;
  const catalog = $('#catalog');
  // Both halves of the first page cover the full genre range. Only the
  // second half changes daily. The order stays fixed while browsing.
  const original = [...catalog.children];
  const otherGenres = $('#other-genres');
  if (otherGenres) {
    original.push(...otherGenres.content.children);
    original.sort((a, b) => a.dataset.order - b.dataset.order);
    otherGenres.remove();
  }
  const calendar = JSON.parse(catalog.dataset.daily);
  const day = Math.floor(Date.now() / 86400000) % calendar.length;
  const daily = calendar[day].map(index => original[index]);
  const games = [...new Set([...original.slice(0, Number(catalog.dataset.leaders)), ...daily, ...original])];
  const popular = [...games].sort((a, b) => a.dataset.popularity - b.dataset.popularity);
  catalog.replaceChildren(...games);
  const bySlug = new Map(games.map((game) => [game.dataset.slug, game]));
  const spotlight = $('.showcase') || $('#layout-cinema').content.querySelector('.showcase');
  const panels = spotlight.querySelector('.panels');
  const slide = () => panels.querySelector('.feature:not([hidden]) [data-bookmark]')?.dataset.bookmark;
  let homeRandom = false;
  const bookmarks = new Map([...spotlight.querySelectorAll('[data-bookmark]')].map((b) => [b.dataset.bookmark, b]));
  const query = $('#q');
  const model = $('#model');
  const inputs = $('#inputs');
  const sort = $('#sort');
  const chips = $('.chips');
  const rail = $('.rail');
  const preview = $('#game-preview');
  const usePathRouting = root.hasAttribute('data-home') && /^https?:$/.test(location.protocol);
  const rootUrl = new URL(root.dataset.root || './', location.href);
  const genreAnchors = new Set([...chips.children].map((c) => c.dataset.anchor).filter(Boolean));
  if (usePathRouting) {
    const toRootPath = (val) => {
      if (!val || val.startsWith('/') || val.startsWith('#') || /^[a-z]+:/i.test(val)) return val;
      // Relative references in a genre document already include ../../.
      const resolved = new URL(val, location.href);
      return resolved.pathname + resolved.search + resolved.hash;
    };
    const normalizeTree = (scope) => {
      for (const el of scope.querySelectorAll('img[src]')) el.setAttribute('src', toRootPath(el.getAttribute('src')));
      for (const el of scope.querySelectorAll('source[srcset]')) el.setAttribute('srcset', toRootPath(el.getAttribute('srcset')));
      for (const el of scope.querySelectorAll('link[rel="icon"][href], link[rel="stylesheet"][href], a[href]:not([href^="http"])')) {
        el.setAttribute('href', toRootPath(el.getAttribute('href')));
      }
      for (const el of scope.querySelectorAll('[data-cover]')) el.dataset.cover = toRootPath(el.dataset.cover);
    };
    normalizeTree(document);
    for (const tpl of document.querySelectorAll('template')) normalizeTree(tpl.content);
    // Native links must also work on copy, middle-click and Open in new tab.
    // History navigation changes the base URL even when the DOM stays mounted.
    const shareLinks = [...document.querySelectorAll('.genre-links a, #catalog .launch')];
    function preserveTheme() {
      const explicit = new URLSearchParams(location.search).has('theme');
      const suffix = explicit ? '?theme=' + root.dataset.theme : '';
      $('#saved').href = new URL(suffix + '#favorites', rootUrl).href;
      for (const link of shareLinks) {
        if (link.search !== suffix) link.search = suffix;
      }
    }
    preserveTheme();
    document.addEventListener('themechange', () => queueMicrotask(preserveTheme));
    window.addEventListener('popstate', preserveTheme);
  }
  const pick = $('#genre-template').content.firstElementChild;
  const pickSave = pick.querySelector('.pick-save');
  const shuffle = pick.querySelector('#next-pick');
  const showPick = $('#show-pick');
  // The shortcut only helps when the recommended game is off screen.
  new IntersectionObserver(([entry]) => {
    showPick.toggleAttribute('data-in-view', entry.intersectionRatio >= .5);
  }, { threshold: .5 }).observe(pick.querySelector('.spotlight-text'));
  const seen = new Set();
  let recommended;
  let nextPick;
  // Measure the actual field as the four headers allocate different widths.
  const fullHint = query.placeholder;
  new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width;
    query.placeholder = width < 112 ? 'Izlash' : width < 206 ? 'O‘yin izlash' : fullHint;
  }).observe(query);
  const pageSize = 24;
  const storageKey = 'javon:saved';
  const pendingFavorites = new Map();
  let genre = '';
  let onlySaved = false;
  let limit = pageSize;
  let matches = [];
  let lastPick;
  function readFavorites() {
    const value = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const entries = new Set(Array.isArray(value) ? value : []);
    for (const [slug, active] of pendingFavorites) {
      if (active) entries.add(slug);
      else entries.delete(slug);
    }
    return entries;
  }
  let saved = new Set();
  try { saved = readFavorites(); } catch { /* Keep working in memory. */ }

  const normalize = (value) => value.normalize('NFKD').replace(/[ʻ‘’ʼʼ`']/g, '').replace(/\p{M}/gu, '').toLowerCase();
  const title = (game) => game.querySelector('h3').textContent;
  const names = new Map(games.map(game => [game, normalize(title(game))]));
  const searchText = new Map(games.map((game) => [game, normalize([
    title(game), game.querySelector('.credit').dataset.maker, game.querySelector('.credit').textContent, game.querySelector('.desc').textContent,
    game.dataset.genre, game.dataset.model, game.dataset.slug.replaceAll('-', ' '),
  ].join(' '))]));
  const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
  const alphabetical = [...games].sort((a, b) => collator.compare(title(a), title(b)));

  function refreshSave(game) {
    const button = game.querySelector('.save');
    const active = saved.has(game.dataset.slug);
    button.setAttribute('aria-pressed', active);
    button.title = active ? 'Sevimlilardan chiqarish' : 'Sevimlilarga qo‘shish';
    const featured = bookmarks.get(game.dataset.slug);
    for (const save of [featured, pickSave, $('#preview-save')]) {
      if (save?.dataset.bookmark !== game.dataset.slug) continue;
      save.setAttribute('aria-pressed', active);
      save.title = button.title;
      save.querySelector('span').textContent = active ? 'Saqlandi' : 'Saqlash';
    }
  }

  const cinema = () => document.documentElement.dataset.theme === 'cinema';
  const cover = (game) => cinema() && game.dataset.cover;
  const genreIcon = (game) => [...chips.children].find((chip) =>
    chip.dataset.genre === game.dataset.genre).querySelector('.icon').cloneNode(true);

  // A failed poster can still use the original screenshot. Keep the fallback
  // tied to this image, even if the player shuffles while it is loading.
  function watchArt(image, game) {
    function fallback() {
      const shot = game.querySelector('.shot img');
      if (image.classList.contains('poster') && shot) {
        image.classList.remove('poster');
        image.src = shot.src;
      } else image.replaceWith(genreIcon(game));
    }
    image.addEventListener('error', fallback);
    if (image.isConnected && image.complete && !image.naturalWidth) fallback();
  }
  for (const [slug, button] of bookmarks) {
    const image = button.closest('.feature').querySelector('.key-art');
    watchArt(image, bySlug.get(slug));
  }

  function pickTitle(name) {
    const heading = pick.querySelector('h1');
    if (!cinema()) {
      heading.textContent = name;
      return;
    }
    // Prefer a subtitle after punctuation, otherwise keep short opening words
    // together. Retain the complete original name in the accessible heading.
    const parts = name.match(/^(.+?)( · |: )(.+)$/) || name.match(/^(.{4,}?)( )(.+)$/);
    const lead = parts ? parts[1] : name;
    heading.textContent = lead;
    const letters = lead.replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu, 'XX').length;
    heading.style.setProperty('--letters', letters);
    if (parts) {
      const separator = document.createElement('span');
      const subtitle = document.createElement('span');
      separator.className = 'sr';
      separator.textContent = parts[2];
      subtitle.textContent = parts[3];
      heading.append(separator, subtitle);
    }
  }

  function displayPick(game) {
    const name = title(game);
    const art = pick.querySelector('.pick-art');
    const label = art.querySelector('.preview-label');
    const poster = cover(game);
    const source = poster || game.querySelector('.shot img')?.src;
    if (source) {
      const image = new Image();
      image.alt = poster ? `${name} – Keng tasvir` : `${name} – ${game.dataset.previewLabel}`;
      image.classList.toggle('poster', Boolean(poster));
      watchArt(image, game);
      image.src = source;
      art.replaceChildren(image, label);
    } else art.replaceChildren(genreIcon(game), label);
    pick.dataset.slug = game.dataset.slug;
    pick.dataset.length = name.length > 23 ? 'long' : name.length > 12 ? 'medium' : 'short';
    pick.querySelector('.pick-genre').replaceChildren(genreIcon(game), game.dataset.genre);
    pickTitle(name);
    pick.querySelector('.pick-description').textContent = game.querySelector('.desc').textContent;
    const play = pick.querySelector('.pick-play');
    const action = game.dataset.action || 'O‘ynash';
    play.href = new URL(`play/${game.dataset.slug}/`, rootUrl).href;
    play.querySelector('span').textContent = action;
    play.toggleAttribute('data-alternate', Boolean(game.dataset.action));
    play.setAttribute('aria-label', `${action} — ${name} yangi varaqda ochiladi`);
    art.dataset.preview = game.dataset.slug;
    art.setAttribute('aria-label', `Ko‘rish — ${ name}`);
    pickSave.dataset.bookmark = game.dataset.slug;
    pickSave.setAttribute('aria-label', `Saqlash — ${ name}`);
    refreshSave(game);
  }

  function scoped() {
    return Boolean(genre || onlySaved || query.value.trim() || model.value || inputs.value);
  }

  // Shuffle and autoplay share one bag of matches, including unloaded cards.
  // Drawing a candidate for preloading must not mark it as seen.
  function drawPick(candidates, introduce = false) {
    let pool = candidates.filter(game => !seen.has(game));
    if (!pool.length) pool = candidates.filter(game => game !== recommended || candidates.length === 1);
    if (introduce && genre && !seen.size) {
      const picks = games.filter(game => game.hasAttribute('data-shortlist') && pool.includes(game)).slice(0, 4);
      if (picks.length) pool = picks;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function updatePick(advance = false, redraw = false) {
    const home = cinema() && !scoped() && homeRandom;
    const filtered = genre || (scoped() && (cinema() || root.dataset.theme === 'press'));
    // Keep text-only games in search and Favorites, outside the Cinema spotlight.
    const candidates = cinema() ? matches.filter(game => game.dataset.cover || game.dataset.previewLabel) : matches;
    root.classList.toggle('in-genre', Boolean(filtered));
    panels.hidden = home;
    spotlight.classList.toggle('random-slide', home);
    if ((!filtered && !home) || !candidates.length) {
      pick.remove();
      if (!candidates.length) recommended = null;
    } else {
      shuffle.hidden = !cinema() && candidates.length < 2;
      shuffle.disabled = candidates.length < 2;
      if (!candidates.includes(recommended) || (advance && !shuffle.disabled)) {
        recommended = (advance && nextPick) || drawPick(candidates, !advance);
        if (seen.has(recommended)) seen.clear();
        seen.add(recommended);
        redraw = true;
      }
      if (redraw || pick.dataset.slug !== recommended.dataset.slug) displayPick(recommended);
      pick.querySelector('.pick-kind').textContent = matches.length === 1 ? 'Yagona natija' : candidates.length === 1 ? 'Tavsiya' : 'Tasodifiy tanlov';
      const container = home ? spotlight : $('main');
      if (pick.parentElement !== container) container.prepend(pick);
    }

    // Search, Favorites and the home Shuffle also use this element. Only
    // an explicit genre enables the random Cinema slideshow.
    nextPick = cinema() && genre && candidates.length > 1 ? drawPick(candidates) : null;
    pick.dispatchEvent(new CustomEvent('pickchange', { detail: nextPick }));
  }

  pick.addEventListener('advancepick', () => {
    if (!nextPick) return;
    updatePick(true);
    queueRemember();
  });

  function advancePick() {
    if (matches.length < 2) return;
    if (!scoped() && !homeRandom) {
      homeRandom = true;
      seen.add(bySlug.get(slide()));
    }
    updatePick(true);
    shuffle.focus({ preventScroll: true });
    queueRemember();
  }
  shuffle.addEventListener('click', advancePick);
  panels.addEventListener('click', (event) => {
    if (event.target.closest('.shuffle')) advancePick();
  });
  spotlight.addEventListener('featurechange', () => {
    homeRandom = false;
    recommended = null;
    updatePick();
    queueRemember();
  });

  function render() {
    inputs.dataset.active = Boolean(inputs.value);
    const term = query.value.trim();
    const words = normalize(term).split(/\s+/);
    if (orderBy === 'featured') prioritizeTitles(words);
    const globalMatches = [...catalog.children].filter((game) =>
      words.every((word) => searchText.get(game).includes(word)));
    matches = globalMatches.filter(({ dataset }) => {
      const supported = dataset.inputs.split(', ');
      return (!onlySaved || saved.has(dataset.slug)) &&
        (!genre || dataset.genre === genre) &&
        (!model.value || dataset.model === model.value) &&
        (!inputs.value || supported.includes(inputs.value) ||
          (inputs.value === 'Telefon' && supported.includes('Sensorli ekran')));
    });
    const count = matches.length;
    const page = new Set(matches.slice(0, limit));
    for (const game of games) game.hidden = !page.has(game);
    $('#count').textContent = count;
    $('#section-title').textContent = onlySaved ? 'Sevimlilarim' : 'O‘yinlar';
    const savedCount = games.filter((game) => saved.has(game.dataset.slug)).length;
    $('#saved-count').textContent = savedCount || '';
    $('#status').textContent = `${count} ta o‘yindan ${page.size} tasi ko‘rsatilgan.`;
    $('.pagination').hidden = count <= limit;
    $('#progress').textContent = `${page.size} / ${count}`;
    const filters = [term && `“${term}”`, genre, model.value, inputs.value && `${inputs.value}`].filter(Boolean);
    $('.feedback').hidden = count === 0 || !filters.length;
    $('#summary').textContent = filters.join(' · ');
    $('.empty').hidden = count !== 0;
    const noSaves = onlySaved && !savedCount;
    const searchAll = $('#search-all');
    searchAll.hidden = Boolean(count || !term || !globalMatches.length);
    searchAll.textContent = `“${term}” so‘zini barcha o‘yinlardan izlash (${globalMatches.length})`;
    const scope = [onlySaved && 'Sevimlilar', genre, model.value, inputs.value].filter(Boolean).join(' · ');
    $('.empty h3').textContent = noSaves ? 'Sevimlilar hozircha bo‘sh' : scope ? `${scope} bo‘yicha natija yo‘q` : 'O‘yin topilmadi';
    $('.empty p').textContent = !searchAll.hidden ? 'Tanlangan filtrlardan tashqarida natijalar bor.'
      : noSaves ? 'Sevimlilarga qo‘shish uchun yurakchani bosing.'
      : inputs.value ? 'Faqat tasdiqlangan usullar berilgan. Boshqaruv filtrini olib tashlang.'
      : 'Boshqa nom, muallif yoki filtrni sinab ko‘ring.';
    $('.empty .reset').textContent = noSaves ? 'O‘yinlarni ko‘rish' : 'Filtrlarni tozalash';
    $('.empty .reset').classList.toggle('primary', searchAll.hidden);
    $('#surprise').disabled = !count;
    for (const chip of chips.children) chip.setAttribute('aria-pressed', chip.dataset.genre === genre);
    updatePick();
    showPick.hidden = !pick.isConnected;
  }

  function filter() {
    limit = pageSize;
    seen.clear();
    recommended = null;
    homeRandom = false;
    render();
  }

  function centerGenre() {
    const expand = $('#expand-genres');
    if (!expand) return;
    const buttons = [...chips.children];
    for (const chip of buttons) chip.hidden = false;
    expand.hidden = !mobile();
    if (chips.scrollWidth <= chips.clientWidth) return;
    const active = chips.querySelector('[aria-pressed="true"]');
    // Desktop shows whole genre labels. Always reserve space for the
    // selected genre, even when it was chosen in the More menu.
    if (!mobile()) {
      expand.hidden = false;
      const gap = parseFloat(getComputedStyle(chips).columnGap);
      let available = chips.clientWidth - active.getBoundingClientRect().width;
      const widths = buttons.map(chip => chip.getBoundingClientRect().width + gap);
      buttons.forEach((chip, index) => {
        if (chip === active) return;
        available -= widths[index];
        chip.hidden = available < 0;
      });
      return;
    }
    const left = active.getBoundingClientRect().left - chips.getBoundingClientRect().left;
    if (genre && left >= 40 && left + active.offsetWidth <= chips.clientWidth - 40) return;
    const target = chips.scrollLeft + left + (active.offsetWidth - chips.clientWidth) / 2;
    chips.scrollTo({ left: genre ? target : 0, behavior: 'instant' });
  }

  const mobile = () => matchMedia('(max-width: 760px)').matches;
  function goToLibrary() {
    // Cloud keeps the horizontal rail just above the library on smaller screens.
    const target = mobile() && rail.closest('.genres') ? rail : $('#games');
    const top = scrollY + target.getBoundingClientRect().top - $('header').offsetHeight;
    window.scrollTo({ top, behavior: 'instant' });
  }

  let orderBy = 'featured';
  let rankedFor = '';
  // Keep Tavsiya's relative order within title matches, then show matches
  // from descriptions, creators and tags. Explicit sorts always take priority.
  function prioritizeTitles(words) {
    const term = words.join(' ');
    if (term === rankedFor) return;
    rankedFor = term;
    if (!term) {
      catalog.replaceChildren(...games);
      return;
    }
    const titles = [], others = [];
    for (const game of games) {
      const byTitle = words.every(word => names.get(game).includes(word));
      (byTitle ? titles : others).push(game);
    }
    catalog.replaceChildren(...titles, ...others);
  }
  let mix = history.state?.mix;
  function setOrder(value) {
    sort.value = value;
    if (orderBy === value) return;
    orderBy = value;
    rankedFor = '';
    const orders = { featured: games, popular, az: alphabetical, za: [...alphabetical].reverse() };
    if (value === 'random') {
      // Save the permutation by slug so Back still works after a catalogue update.
      if (!mix) {
        mix = games.map(g => g.dataset.slug);
        for (let i = mix.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [mix[i], mix[j]] = [mix[j], mix[i]];
        }
      }
      orders.random = [...new Set([...mix.map(slug => bySlug.get(slug)).filter(Boolean), ...games])];
    }
    catalog.replaceChildren(...(orders[value] || games));
  }

  function setView(view) {
    catalog.classList.toggle('list', view === 'list');
    for (const button of document.querySelectorAll('[data-view]')) {
      button.setAttribute('aria-pressed', button.dataset.view === view);
    }
  }

  // A history entry belongs to a single visit to a list. Keep search terms
  // out of public links, and remember a visible game when the list reflows.
  history.scrollRestoration = 'manual';
  let pending;
  function remember() {
    clearTimeout(pending);
    if (history.state?.preview) return;
    const bar = $('header').getBoundingClientRect().bottom;
    const anchor = catalog.getBoundingClientRect().top < bar
      ? matches.slice(0, limit).find((game) => game.getBoundingClientRect().bottom > bar + 16)
      : null;
    const state = {
      theme: root.dataset.theme, collection: true, genre, onlySaved, limit,
      term: query.value, model: model.value, inputs: inputs.value,
      sort: sort.value, mix: sort.value === 'random' ? mix : undefined,
      view: catalog.classList.contains('list') ? 'list' : 'grid',
      homeRandom, slide: slide(), pick: recommended?.dataset.slug,
      seen: [...seen].map((game) => game.dataset.slug),
      y: scrollY, anchor: anchor?.dataset.slug, offset: anchor ? anchor.getBoundingClientRect().top - bar : 0,
    };
    try { history.replaceState(state, ''); } catch { /* History writes may be throttled. */ }
  }

  function queueRemember() {
    clearTimeout(pending);
    pending = setTimeout(remember, 180);
  }

  // A preview takes one Back press. Rerolling replaces it, leaving the
  // catalogue entry and its position untouched underneath.
  preview.addEventListener('previewing', ({ detail }) => {
    if (usePathRouting) document.title = title(bySlug.get(detail.slug)) + ' | O‘yinlar javoni';
    if (history.state?.preview?.slug === detail.slug) return;
    remember();
    const state = { ...history.state, preview: detail };
    const previewUrl = usePathRouting ? new URL(`game/${detail.slug}/` + location.search, rootUrl) : undefined;
    try {
      if (history.state?.preview) history.replaceState(state, '', previewUrl);
      else history.pushState(state, '', previewUrl);
    } catch { /* The dialog also works when history writes are unavailable. */ }
  });
  preview.addEventListener('close', () => {
    if (!preview.open && history.state?.preview) history.back();
  });

  function showGame(game, random, hero = false) {
    if (random) lastPick = game;
    const trigger = random ? $('#surprise') : hero ? $(`[data-preview="${game.dataset.slug}"]`) : game.querySelector('.launch');
    preview.dispatchEvent(new CustomEvent('showgame', {
      detail: { game, trigger: trigger || $('#explore'), canReroll: random && matches.length > 1 },
    }));
  }

  function markSection() {
    if (usePathRouting) {
      const selected = [...chips.children].find(chip => chip.dataset.genre === genre);
      document.title = onlySaved ? 'Sevimlilarim | O‘yinlar javoni' : selected?.dataset.title || catalog.dataset.title;
    }
    for (const link of document.querySelectorAll('nav[aria-label="Asosiy"] a')) link.removeAttribute('aria-current');
    $(location.hash === '#about' ? 'nav[aria-label="Asosiy"] a[href="#about"]' : onlySaved ? '#saved' : '#explore').setAttribute('aria-current', 'page');
  }

  function restore(state) {
    // Reordering search results detaches the focused link momentarily.
    const focusedCardControl = catalog.contains(document.activeElement) ? document.activeElement : null;
    if (state.sort === 'random' && state.mix && state.mix.some((slug, index) => slug !== mix?.[index])) {
      mix = state.mix;
      orderBy = '';
    }
    setOrder(state.sort);
    setView(state.view);
    query.value = state.term;
    model.value = state.model;
    inputs.value = state.inputs;
    genre = state.genre;
    onlySaved = state.onlySaved;
    limit = state.limit;
    homeRandom = state.homeRandom;
    recommended = bySlug.get(state.pick);
    seen.clear();
    for (const slug of state.seen) if (bySlug.has(slug)) seen.add(bySlug.get(slug));
    spotlight.dispatchEvent(new CustomEvent('restorefeature', { detail: state.slide }));
    render();
    markSection();
    centerGenre();
    const anchor = bySlug.get(state.anchor);
    if (anchor && !anchor.hidden) {
      window.scrollBy(0, anchor.getBoundingClientRect().top - $('header').getBoundingClientRect().bottom - state.offset);
    } else window.scrollTo(0, state.y);
    if (state.preview) {
      const game = bySlug.get(state.preview.slug);
      if (matches.includes(game)) {
        showGame(game, state.preview.random, state.preview.hero);
        return;
      }
      // A favorite may have been removed in another tab since this visit.
      history.replaceState({ ...state, preview: null }, '');
    }
    if (focusedCardControl) {
      const rect = focusedCardControl.getBoundingClientRect();
      if (rect.bottom <= $('header').offsetHeight || rect.top >= innerHeight) {
        const link = onlySaved ? $('#saved') : $('#explore');
        link.focus({ preventScroll: true });
      } else focusedCardControl.focus({ preventScroll: true });
    }
  }

  function push(target) {
    remember();
    const clean = target.replace(/^#/, '');
    let url;
    if (usePathRouting) {
      if (genreAnchors.has(clean)) {
        url = new URL(`genre/${clean}/` + location.search, rootUrl);
      } else if (clean === 'about' || clean === 'top') {
        url = new URL(location.href);
        url.hash = clean;
      } else {
        url = new URL(location.search + (clean ? '#' + clean : ''), rootUrl);
      }
    } else {
      url = new URL(location.href);
      url.hash = target;
    }
    try { history.pushState(null, '', url); } catch { /* Keep the controls usable in local files. */ }
  }

  function changeFilters(nextGenre, favorites, term = '', nextModel = '', nextInputs = '') {
    genre = nextGenre;
    onlySaved = favorites;
    model.value = nextModel;
    inputs.value = nextInputs;
    query.value = term;
    filter();
    markSection();
    centerGenre();
  }

  function navigate(state) {
    clearTimeout(pending);
    if (state?.collection) {
      restore(state);
      return;
    }
    const pathGenre = (usePathRouting || root.dataset.root === '../../') ? location.pathname.match(/\/genre\/([a-z0-9-]+)(?:\/index\.html|\/)?$/)?.[1] : null;
    const pathGame = usePathRouting ? location.pathname.match(/\/game\/([a-z0-9-]+)\/?$/)?.[1] : null;
    const hash = location.hash;
    const anchor = pathGenre || hash.slice(1);
    const chip = [...chips.children].find((c) => c.dataset.anchor && c.dataset.anchor === anchor);
    const favorites = hash === '#favorites' || hash === '#saved';
    if (hash === '#about' || hash === '#top') {
      if (pathGenre && chip?.dataset.genre !== genre) changeFilters(chip?.dataset.genre || '', false);
      else {
        render();
        markSection();
      }
      $(hash).scrollIntoView();
    } else {
      changeFilters(chip?.dataset.genre || '', favorites);
      if (favorites || hash === '#games') goToLibrary();
      else window.scrollTo(0, 0);
      if (pathGame && bySlug.has(pathGame)) showGame(bySlug.get(pathGame), false);
    }
    queueRemember();
  }

  $('.skip').addEventListener('click', event => {
    event.preventDefault();
    $('#games').focus({ preventScroll: true });
    goToLibrary();
  });
  for (const link of document.querySelectorAll('nav[aria-label="Asosiy"] a, footer a[href="#top"]')) {
    link.addEventListener('click', (event) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.hash !== location.hash || (usePathRouting && location.pathname !== rootUrl.pathname && link.hash === '#games')) {
        push(link.hash);
      }
      navigate(null);
    });
  }
  window.addEventListener('popstate', (event) => {
    for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
    navigate(event.state);
  });
  window.addEventListener('scroll', queueRemember, { passive: true });
  window.addEventListener('pagehide', remember);

  let alignResults;
  query.addEventListener('input', () => {
    cancelAnimationFrame(alignResults);
    const inLibrary = $('#games').getBoundingClientRect().top <= $('header').offsetHeight + 1;
    filter();
    if (inLibrary || query.value || !matches.length) {
      goToLibrary();
      // Some browsers scroll the caret of the sticky search field into
      // view after the input event, leaving the bottom of the cover visible.
      alignResults = requestAnimationFrame(() => {
        if (document.activeElement === query) goToLibrary();
      });
    }
    queueRemember();
  });
  document.addEventListener('keydown', (event) => {
    if ($('dialog[open]') || event.isComposing) return;
    if (event.key === '/' && !event.altKey && !event.metaKey && !event.ctrlKey && event.target !== query) {
      event.preventDefault();
      query.focus();
    }
    if (event.key === 'Enter' && event.target === query) {
      event.preventDefault();
      goToLibrary();
      const first = matches[0];
      if (first) {
        first.querySelector('.launch').focus({ preventScroll: true });
        if (first.getBoundingClientRect().top > innerHeight - 90) first.scrollIntoView({ block: 'start' });
      } else $('#status').textContent = $('.empty h3').textContent;
    }
  });

  for (const select of [model, inputs, sort]) {
    select.addEventListener('change', () => {
      const inLibrary = $('#games').getBoundingClientRect().top <= $('header').offsetHeight + 1;
      if (select === sort) {
        if (sort.value === 'random') mix = null;
        setOrder(sort.value);
        limit = pageSize;
        render();
      } else filter();
      if (inLibrary) goToLibrary();
      queueRemember();
    });
  }
  for (const button of document.querySelectorAll('[data-view]')) {
    button.addEventListener('click', () => {
      setView(button.dataset.view);
      queueRemember();
    });
  }
  for (const chip of chips.children) {
    chip.addEventListener('click', () => {
      const next = chip.dataset.genre;
      const stay = mobile() && (scrollY > 0 || rail.getBoundingClientRect().top > innerHeight);
      if (next !== genre) {
        push(onlySaved ? 'favorites' : chip.dataset.anchor || '');
        changeFilters(next, onlySaved, query.value, model.value, inputs.value);
      }
      if (stay || !matches.length) goToLibrary();
      else window.scrollTo(0, 0);
      queueRemember();
    });
  }
  showPick.addEventListener('click', () => {
    window.scrollTo(0, 0);
    pick.querySelector('.pick-play').focus({ preventScroll: true });
  });

  $('#search-all').addEventListener('click', () => {
    push('games');
    changeFilters('', false, query.value);
    goToLibrary();
    matches[0]?.querySelector('.launch').focus({ preventScroll: true });
    queueRemember();
  });
  for (const button of document.querySelectorAll('.reset')) {
    button.addEventListener('click', () => {
      const favorites = onlySaved && Boolean($('#saved-count').textContent);
      push(favorites ? 'favorites' : 'games');
      changeFilters('', favorites);
      goToLibrary();
      queueRemember();
    });
  }
  $('#more').addEventListener('click', () => {
    const firstNew = matches[limit];
    limit += pageSize;
    render();
    firstNew?.querySelector('.launch').focus({ preventScroll: true });
    queueRemember();
  });
  // Revealing More can change the rail's height. Only refit on width
  // changes, outside the observer's layout pass.
  let railWidth;
  new ResizeObserver(([{ contentRect }]) => {
    if (railWidth === contentRect.width) return;
    railWidth = contentRect.width;
    requestAnimationFrame(centerGenre);
  }).observe(rail);
  window.addEventListener('pageshow', () => requestAnimationFrame(centerGenre));
  document.addEventListener('themechange', () => {
    updatePick(false, true);
    showPick.hidden = !pick.isConnected;
    queueRemember();
    centerGenre();
  });

  function choose() {
    if (!matches.length) return;
    const pool = matches.length > 1 ? matches.filter((g) => g !== lastPick) : matches;
    showGame(pool[Math.floor(Math.random() * pool.length)], true);
  }
  $('#surprise').addEventListener('click', choose);
  $('#reroll').addEventListener('click', choose);

  function showFavorites(next) {
    const before = saved;
    const focused = document.activeElement.closest('.game');
    const index = onlySaved && focused ? matches.indexOf(focused) : -1;
    saved = next;
    for (const card of games) {
      const slug = card.dataset.slug;
      if (before.has(slug) !== saved.has(slug)) refreshSave(card);
    }
    render();
    if (index >= 0 && focused.hidden) {
      const neighbor = matches[Math.min(index, matches.length - 1, limit - 1)];
      (neighbor?.querySelector('.save') || $('.empty .reset')).focus();
    }
    if (preview.open && preview.hasAttribute('data-random') && onlySaved) {
      if (!matches.length) preview.close();
      else if (!matches.includes(lastPick)) choose();
      else $('#reroll').hidden = matches.length < 2;
    }
  }

  function syncFavorites() {
    try { showFavorites(readFavorites()); } catch { /* Storage is unavailable. */ }
  }
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) syncFavorites();
  });
  window.addEventListener('pageshow', (event) => { if (event.persisted) syncFavorites(); });

  function saveFavorite(slug, active) {
    let next, persistent = true;
    try { next = readFavorites(); }
    catch { next = new Set(saved); persistent = false; }
    const added = active && !next.has(slug);
    if (active) next.add(slug);
    else next.delete(slug);
    if (persistent) {
      try {
        localStorage.setItem(storageKey, JSON.stringify([...next]));
        pendingFavorites.clear();
      }
      catch { persistent = false; }
    }
    if (!persistent) pendingFavorites.set(slug, active);
    showFavorites(next);
    $('#status').textContent = title(bySlug.get(slug)) + (active ? ' sevimlilarga qo‘shildi' : ' sevimlilardan chiqarildi') +
      '.' + (persistent ? '' : ' O‘zgarishlar faqat shu safar saqlanadi.');
    if (added) document.dispatchEvent(new Event('favoriteadded'));
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('.save, [data-bookmark]');
    if (!button) return;
    const slug = button.dataset.bookmark || button.closest('.game').dataset.slug;
    const active = button.getAttribute('aria-pressed') !== 'true';
    // Merge the user's intent with the latest on-disk list, even if the tab was asleep.
    // Serialize simultaneous read/modify/write operations where Web Locks is available.
    const apply = () => saveFavorite(slug, active);
    if (navigator.locks) navigator.locks.request(storageKey, apply);
    else apply();
  });

  games.forEach(refreshSave);
  root.classList.add('js');
  navigate(history.state);
  document.fonts.ready.then(centerGenre);
})();
