export function genreMenu({ icon }) {
  return `<template id="genre-triggers">
  <button type="button" id="browse-genres" aria-haspopup="dialog" aria-controls="genre-menu">Janrlar${icon('down')}</button>
  <button type="button" id="expand-genres" aria-label="Barcha janrlarni ko‘rsatish" aria-haspopup="dialog" aria-controls="genre-menu"><span>Yana</span>${icon('down')}</button>
</template>
<dialog id="genre-menu" aria-labelledby="genre-menu-title">
  <div class="genre-menu-head">
    <h2 id="genre-menu-title">Janrlar</h2>
    <button type="button" aria-label="Janrlarni yopish">${icon('close')}</button>
  </div>
  <div class="genre-options"></div>
</dialog>`;
}
