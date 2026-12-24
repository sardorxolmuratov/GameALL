// Move the live controls between four small page layouts. Inactive templates
// keep their own cover, including the current slide in Cinema.
(() => {
  const root = document.documentElement;
  const $ = (selector) => document.querySelector(selector);
  const parts = {
    nav: $('nav'), search: $('.search'), surprise: $('#surprise'),
    switcher: $('.theme-switcher'), controls: $('#games'),
  };
  const rail = $('.rail');
  const contact = $('footer a[href$="contact/"]');
  const themeKey = 'javon:theme';
  const toggle = $('#theme-toggle');
  const panel = $('#theme-panel');
  const choices = [...panel.querySelectorAll('[data-theme-choice]')];
  const layout = (name) => document.getElementById('layout-' + name);
  const preview = self !== top && window.name === 'javon-preview';
  const entry = root.dataset.theme;

  function apply(name) {
    // A direct theme entry may differ from the visitor's saved preference.
    if (contact) contact.search = '?theme=' + name;
    const target = layout(name);
    const previous = layout(root.dataset.theme);
    if (target !== previous) {
      for (const slot of target.content.querySelectorAll('[data-slot]')) {
        const control = parts[slot.dataset.slot];
        control.replaceWith(slot.cloneNode());
        slot.replaceWith(control);
      }
      const sidebar = target.content.querySelector('.genres');
      if (sidebar) sidebar.append(rail);
      else parts.controls.querySelector('.toolbar').after(rail);
      const pick = $('#genre-pick');
      if (pick) target.content.querySelector('main').prepend(pick);
      previous.content.append($('header'), $('main'));
      $('footer').before(target.content);
      root.dataset.theme = name;
      $('meta[name="color-scheme"]').content = target.dataset.scheme;
      $('link[rel="icon"]').href = $('.brand-mark').src;
      for (const css of document.querySelectorAll('link[data-style]')) {
        css.media = css.dataset.style === name ? 'all' : 'not all';
      }
    }
    for (const choice of choices) {
      const active = choice.dataset.themeChoice === name;
      choice.setAttribute('aria-pressed', active);
      if (active) toggle.setAttribute('aria-label', 'Mavzu tanlash, joriy mavzu ' + choice.textContent.trim());
    }
  }

  function openPanel(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', open);
    if (open) panel.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  }

  function closePanel() {
    openPanel(false);
    toggle.focus({ preventScroll: true });
  }

  function choose(name) {
    openPanel(false);
    // Anchor on the same game when changing the layout partway down a list.
    const bar = $('header').getBoundingClientRect().bottom;
    const library = parts.controls;
    const anchor = $('#catalog').getBoundingClientRect().top < bar
      ? [...document.querySelectorAll('#catalog .game:not([hidden])')].find((game) => game.getBoundingClientRect().bottom > bar + 32)
      : library;
    const offset = anchor && anchor.getBoundingClientRect().top - bar;
    const keepPlace = anchor && library.getBoundingClientRect().top <= bar + 1;
    apply(name);
    document.dispatchEvent(new Event('themechange'));
    if (keepPlace) window.scrollBy(0, anchor.getBoundingClientRect().top - $('header').getBoundingClientRect().bottom - offset);
    toggle.focus({ preventScroll: true });

    try { localStorage.setItem(themeKey, name); }
    catch { /* The URL still retains the choice if storage is unavailable. */ }
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      const url = new URL('./', location.href);
      url.search = location.search;
      url.hash = location.hash;
      url.searchParams.set('theme', name);
      history.replaceState(history.state, '', url);
    }
  }

  if (preview) {
    parts.switcher.hidden = true;

    return;
  }

  function requestedTheme() {
    const requested = new URLSearchParams(location.search).get('theme');
    if (choices.some((item) => item.dataset.themeChoice === requested)) return requested;
    return null;
  }
  let initial = entry;
  if (root.hasAttribute('data-home')) {
    initial = requestedTheme();
    try { initial ||= localStorage.getItem(themeKey); }
    catch { /* Local storage is optional. */ }
  }
  apply(choices.some((item) => item.dataset.themeChoice === initial) ? initial : entry);
  delete root.dataset.pendingTheme;
  window.addEventListener('popstate', () => {
    const name = requestedTheme() || history.state?.theme || entry;
    if (name && root.dataset.theme !== name) {
      apply(name);
      document.dispatchEvent(new Event('themechange'));
    }
  });

  toggle.addEventListener('click', () => openPanel(panel.hidden));
  $('#theme-close').addEventListener('click', closePanel);
  for (const choice of choices) {
    choice.addEventListener('click', () => choose(choice.dataset.themeChoice));
  }
  document.addEventListener('keydown', (e) => {
    if (panel.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closePanel();
      return;
    }
    const index = choices.indexOf(e.target);
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 2, ArrowUp: -2 }[e.key];
    if (index >= 0 && step) {
      e.preventDefault();
      choices[(index + step + choices.length) % choices.length].focus();
    }
  });
  const dismissOutside = (e) => {
    if (!panel.hidden && !parts.switcher.contains(e.target)) openPanel(false);
  };
  document.addEventListener('click', dismissOutside);
  document.addEventListener('focusin', dismissOutside);
})();
