export function cloud({ games, asset, brand, nav, search, surprise, rail, controls, switcher }) {
  return `
<header class="mast">
  <div class="wrap bar">
    ${brand}
    ${search}${nav}${switcher}
  </div>
</header>
<main class="wrap playground">
  <section class="cloud-banner" aria-label="O‘yinlar javoni">
    <img class="bunny" src="${asset('styles/cloud.webp')}" alt="" fetchpriority="high" width="2172" height="724">
    <div>
      <h1>O‘yin vaqti!</h1>
      <p><strong>${games.length} ta o‘yin va demo</strong>ni kashf eting.</p>
      ${surprise}
    </div>
  </section>
  <aside class="genres interactive" aria-label="O‘yin janrlari">
    <h2>Janrlar</h2>${rail}
  </aside>
  ${controls}
</main>`;
}
