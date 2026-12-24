// Use the same controls as the horizontal rail so that search, history and
// Favorites follow the same rules no matter how the player chooses a genre.
(() => {
  const menu = document.querySelector('#genre-menu');
  const triggers = document.querySelector('#genre-triggers').content;
  const browse = triggers.querySelector('#browse-genres');
  const expand = triggers.querySelector('#expand-genres');
  const rail = document.querySelector('.rail');
  const chips = [...rail.querySelectorAll('.chip')];
  const list = menu.querySelector('.genre-options');
  const buttons = chips.map((chip) => {
    const button = document.createElement('button');
    button.type = 'button';
    const label = document.createElement('span');
    label.textContent = chip.dataset.genre || chip.textContent;
    button.append(chip.querySelector('.icon').cloneNode(true), label);
    button.addEventListener('click', () => {
      menu.close();
      chip.click();
      // The desktop More trigger may disappear as the rail adjusts.
      if (!browse.getClientRects().length && !chip.hidden) chip.focus({ preventScroll: true });
    });
    return button;
  });
  list.append(...buttons);

  function open(event) {
    buttons.forEach((button, index) => {
      button.setAttribute('aria-pressed', chips[index].getAttribute('aria-pressed'));
    });
    // Taps on Safari don't focus the opener, which the dialog restores on close.
    event.currentTarget.focus({ preventScroll: true });
    menu.showModal();
    list.querySelector('[aria-pressed=true]').focus();
  }

  // Both containers move with the live controls when the theme changes.
  document.querySelector('.theme-switcher').prepend(browse);
  rail.append(expand);
  browse.addEventListener('click', open);
  expand.addEventListener('click', open);
  menu.querySelector('.genre-menu-head button').addEventListener('click', () => menu.close());
  menu.addEventListener('click', (event) => {
    if (event.target === menu) menu.close();
  });
  list.addEventListener('keydown', (event) => {
    const index = buttons.indexOf(event.target);
    // Barchasi occupies the first row on its own.
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: index ? 2 : 1 }[event.key];
    if (index < 0 || !step) return;
    event.preventDefault();
    buttons[Math.max(0, index + step)]?.focus();
  });
})();
