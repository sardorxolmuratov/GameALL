// Generate the Markdown directory and crawlable static site from one catalogue.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync, rmdirSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { icon, sprite } from './icons.mjs';
import { gamepad } from './brand.mjs';
import { cinema } from './cinema.mjs';
import { rankGames } from './ranking.mjs';
import { press } from './press.mjs';
import { cloud } from './cloud.mjs';
import { gamePreview } from './preview.mjs';
import { genreMenu } from './genre-menu.mjs';
import { displayGame } from './facts.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docs = (file) => path.join(root, 'docs', file);
import { genreMetadata, renderGamePage, renderPlayPage, extras } from './pages.mjs';
const SITE = process.env.SITE_URL?.replace(/\/?$/, '/') || '';
if(SITE && !/^https?:\/\//.test(SITE)) throw Error('SITE_URL manzilini tekshiring');
const genreSlug = s => s.toLowerCase().replaceAll('‘','').replace(/[^a-z0-9]+/g,'-');

const sourceLabels = {
  'maker post': 'Muallif yozuvi',
  'game page': 'O‘yin sahifasi',
  'YC Astra Games listing': 'YC sahifasi',
};
const categories = {
  'Jangari': ['Jangari', 'action'],
  'Sarguzasht va RPG': ['Sarguzasht', 'adventure'],
  'Poyga va haydash': ['Poyga', 'racing'],
  'Arkada va hordiq': ['Arkada', 'arcade'],
  'Simulyator': ['Simulyator', 'simulation'],
  'Jumboq va stol o‘yinlari': ['Jumboq', 'puzzle'],
  'Otishma': ['Otishma', 'shooter'],
  'Sport': ['Sport', 'sports'],
  'Izlanish': ['Izlanish', 'exploration'],
  'Parvoz va koinot': ['Parvoz', 'flight'],
  'Dahshat': ['Dahshat', 'horror'],
  'Strategiya': ['Strategiya', 'strategy'],
};
const dataFile = path.join(root, 'data/games.json');
const games = JSON.parse(readFileSync(dataFile, 'utf8')).map(displayGame);

const slugs = new Set();
const urls = new Set();
for (const g of games) {
  const fail = (why) => { throw Error(`${g.slug}: ${why}`); };
  for (const field of ['title', 'slug', 'description', 'model', 'genre', 'url', 'source', 'checked']) {
    if (!g[field]?.trim()) fail(`Missing ${field}`);
  }
  if (!/^[a-z0-9-]+$/.test(g.slug) || slugs.has(g.slug)) fail('Invalid or duplicate slug');
  slugs.add(g.slug);
  for (const link of [g.url, g.source, g.maker_url].filter(Boolean)) {
    if (!['http:', 'https:'].includes(new URL(link).protocol)) fail(`Invalid link ${link}`);
  }
  const url = new URL(g.url).href.replace(/\/$/, '');
  if (urls.has(url)) fail(`Duplicate play URL ${url}`);
  urls.add(url);
  if (!Object.hasOwn(sourceLabels, g.source_type)) fail('Unknown source type');
  if (new Date(g.checked).toISOString().slice(0, 10) !== g.checked) fail('Invalid check date');
  if (g.image && (!/^shots\/[a-z0-9-]+\.webp$/.test(g.image) || !existsSync(docs(g.image)))) {
    fail(`Invalid or missing screenshot ${g.image}`);
  }
}

const checked = games.map((g) => g.checked).sort().pop();
const checkedLong = new Date(checked).toLocaleDateString('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const id = genreSlug;
const ghAnchor = (s) => s.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');
const asset = (file, bytes = readFileSync(docs(file))) => `${file}?v=${createHash('sha256').update(bytes).digest('hex').slice(0, 8)}`;
const playInfo = JSON.parse(readFileSync(path.join(root, 'data/play-info.json'), 'utf8'));
const references = JSON.parse(readFileSync(path.join(root, 'data/cinema-art.json'), 'utf8')).games;
const imageLabels = { game: 'O‘yin ekrani', promo: 'Reklama rasmi', gameplay: 'O‘yin surati', preview: 'Videodan lavha' };
const inputTypes = ['Sensorli ekran', 'Klaviatura', 'Sichqoncha', 'Geympad', 'Telefon'];
const previews = new Map();
for (const [slug, ref] of Object.entries(references)) {
  if (!slugs.has(slug) || !Object.hasOwn(imageLabels, ref.kind) || !ref.source) {
    throw Error(`Invalid image credit for ${slug}`);
  }
  for (const link of [ref.source, ref.asset].filter(Boolean)) {
    if (!['https:', 'http:'].includes(new URL(link).protocol)) throw Error(`Invalid image source for ${slug}`);
  }
}
for (const slug of Object.keys(playInfo)) {
  if (!slugs.has(slug)) throw Error(`Unlisted game in play-info: ${slug}`);
  const { inputs, evidence, useReference } = playInfo[slug];
  if (useReference && !Object.hasOwn(references, slug)) {
    throw Error(`Missing preview source for ${slug}`);
  }
  if (inputs && (!evidence?.trim() || !inputs.length || inputs.some((value) => !inputTypes.includes(value)))) {
    throw Error(`Check control evidence for ${slug}`);
  }
}
// Sharing metadata uses the original WebP dimensions, independent of the CSS crop.
function previewImage(file, label) {
  const bytes = readFileSync(docs(file));
  const chunk = bytes.toString('ascii', 12, 16);
  const src = asset(file, bytes);
  if (chunk === 'VP8X') {
    return { src, label, width: 1 + bytes.readUIntLE(24, 3), height: 1 + bytes.readUIntLE(27, 3) };
  }
  if (chunk === 'VP8 ') {
    return { src, label, width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    const size = bytes.readUInt32LE(21);
    return { src, label, width: 1 + (size & 0x3fff), height: 1 + ((size >>> 14) & 0x3fff) };
  }
  throw Error('Unsupported WebP preview: ' + file);
}
// The library and detail view share the same original preview image.
for (const g of games) {
  const ref = references[g.slug];
  if (playInfo[g.slug]?.textOnly) {
    // Files in docs/ are published even when no page links to them.
    const hasFile = ['shots', 'previews', 'panoramas'].some(dir => existsSync(docs(`${dir}/${g.slug}.webp`)));
    if (g.image || ref || hasFile) throw Error(`Remove artwork for text-only listing: ${g.slug}`);
    continue;
  }
  if (playInfo[g.slug]?.useReference) {
    const file = `previews/${g.slug}.webp`;
    previews.set(g.slug, previewImage(file, imageLabels[ref.kind]));
  } else if (g.image) previews.set(g.slug, previewImage(g.image, 'O‘yin surati'));
}
// A panorama is optional. Keep the screenshot available for cards and error recovery.
const covers = new Map();
for (const { slug } of games) {
  const file = `panoramas/${slug}.webp`;
  if (existsSync(docs(file))) covers.set(slug, asset(file));
}
const selection = JSON.parse(readFileSync(path.join(root, 'data/curation.json'), 'utf8'));
const snapshot = JSON.parse(readFileSync(path.join(root, 'data/engagement.json'), 'utf8'));
const { featured, leaders, rotations, popular, spotlight, signals, reviewed } = rankGames(games, selection, snapshot);
const popularity = new Map(popular.map((game, i) => [game, i]));
const daily = rotations.map(row => row.map(slug => featured.findIndex(g => g.slug === slug)));
const genres = [...new Set(games.map((g) => g.genre))]
  .map((name) => ({ name, items: featured.filter((g) => g.genre === name) }))
  .sort((a, b) => b.items.length - a.items.length);
const models = [...new Set(games.map(g => g.model))].sort((a, b) =>
  Number(a === 'Versiya noma’lum') - Number(b === 'Versiya noma’lum') || b.localeCompare(a, 'en'));
const sentence = (s) => s.charAt(0) + s.slice(1).toLowerCase().replace(/\brpg\b/, 'RPG');
const withImage = games.filter((g) => g.image).length;
const external = 'target="_blank" rel="noopener"';
const category = (name) => categories[name] ?? [name, 'grid'];
const card = (g, index, genreEntry = false) => {
  const [genre, symbol] = category(g.genre);
  const title = esc(g.title);
  const cover = covers.has(g.slug) ? ` data-cover="${covers.get(g.slug)}"` : '';
  const preview = previews.get(g.slug);
  const signal = signals.get(g.source);
  const stats = signal ? ` data-network="${signal.network}" data-likes="${signal.likes}" data-observed="${signal.retrievedAt.slice(0, 10)}"` +
    (signal.views === undefined ? '' : ` data-views="${signal.views}"`) : '';
  const devices = playInfo[g.slug]?.inputs || [];
  const inputs = devices.join(', ');
  const controls = devices.map(type => icon({"Sensorli ekran": "touch", "Klaviatura": "keyboard", "Sichqoncha": "mouse", "Geympad": "controls", "Telefon": "mobile"}[type])).join('');
  const sourceHost = new URL(g.source).hostname;
  const sourceName = g.source_type === 'maker post' && sourceHost === 'x.com' ? 'X yozuvi' : sourceLabels[g.source_type];
  const sourceExternal = sourceHost === 'x.com' ? 'target="_blank" rel="noopener ugc"' : external;
  const shot = preview
    ? `<img src="${esc(preview.src)}" width="${preview.width}" height="${preview.height}" loading="lazy" decoding="async" alt="${title} – ${esc(preview.label)}">`
    : `<span class="cover">${icon(symbol)}${title}</span>`;
  const maker = g.maker_url ? `<a href="${esc(g.maker_url)}" ${external}>${esc(g.maker)}</a>` : esc(g.maker);
  const source = preview ? ` data-preview-label="${preview.label}"` : '';
  return `<article class="game ${symbol}" data-slug="${g.slug}" data-order="${index}" data-destination="${esc(g.url)}"${g.accessNote ? ` data-access="${esc(g.accessNote)}"` : ''}${g.launchLabel !== 'O‘ynash' ? ` data-action="${esc(g.launchLabel)}"` : ''} data-genre="${esc(g.genre)}" data-model="${esc(g.model)}" data-inputs="${inputs}" data-popularity="${popularity.get(g)}"${reviewed.has(g.slug) ? ' data-shortlist' : ''}${stats}${source}${cover}>
<a class="launch" href="game/${g.slug}/" aria-label="Ko‘rish — ${ title}" aria-haspopup="dialog">
<span class="shot">${shot}<span class="play">${icon('inspect')}<span>Ko‘rish</span></span></span>
<h3>${title}</h3>
</a>
<button class="save interactive" type="button" aria-label="Saqlash — ${ title}" aria-pressed="false">${icon('heart')}</button>
<div class="details">
<p class="credit">Katalog muallifi — Janob Sardor${maker ? `<br>O‘yin yaratuvchisi — ${maker}` : ''}</p>
<p class="desc">${esc(g.description)}</p>
<div class="meta"><span class="tag">${esc(genre)}</span>${inputs ? `<span class="control-label" title="${inputs}">${controls}<span>${inputs}</span></span>` : ''}<span class="card-model">${esc(g.model)}</span>
<a href="${esc(g.source)}" ${sourceExternal} aria-label="${sourceName} — ${title}" title="${sourceLabels[g.source_type]}">${sourceName} ${icon('arrow')}</a></div>${genreEntry ? `
<noscript><a class="primary" href="play/${g.slug}/" target="_blank" rel="nofollow noopener">${esc(g.launchLabel)}</a></noscript>` : ''}
</div>
</article>`;
};
const cards = new Map(featured.map((game, index) => [game, card(game, index)]));
const genreMeta = new Map(genres.map(genreObj => [genreObj.name, genreMetadata({ genreObj, SITE, id })]));
const chips = [...genres].sort((a, b) => Object.keys(categories).indexOf(a.name) - Object.keys(categories).indexOf(b.name))
  .map(({ name }) => {
    const [label, symbol] = category(name);
    return `<button type="button" class="chip" data-genre="${esc(name)}" data-anchor="${id(name)}" data-title="${esc(genreMeta.get(name).title)}" aria-label="${esc(name)}" aria-pressed="false">${icon(symbol)}${esc(label)}</button>`;
  }).join('\n');

const title = `O‘yinlar javoni — ${games.length} ta o‘yin va demo`;
const description = `Sun’iy intellekt yordamida yaratilgan ${games.length} ta o‘yin va 3D loyihani kashf eting.`;
const nav = `<nav aria-label="Asosiy">
<a href="#games" id="explore" aria-current="page">Katalog</a>
<a href="#favorites" class="interactive" id="saved">${icon('heart')}Sevimlilar<span id="saved-count"></span></a>
<a href="#about">Loyiha</a>
</nav>`;
const search = `<label class="search interactive">${icon('search')}<input type="search" id="q" placeholder="O‘yin yoki muallifni izlang" aria-label="O‘yin yoki muallifni izlang" autocomplete="off" aria-keyshortcuts="/"><kbd>/</kbd></label>`;
const surprise = `<button type="button" class="primary interactive" id="surprise" title="Tasodifiy o‘yinni ko‘rish" aria-haspopup="dialog">${icon('dice')}Tasodifiy</button>`;
const rail = `<div class="rail interactive">
<div class="chips" role="group" aria-label="Janr bo‘yicha saralash">
<button type="button" class="chip" data-genre="" aria-pressed="true">${icon('grid')}Barchasi</button>
${chips}
</div>
</div>`;

const orderedGenres = [...genres].sort((a, b) => Object.keys(categories).indexOf(a.name) - Object.keys(categories).indexOf(b.name));
const footer = `<footer id="about">
<div class="wrap">
<div class="info">
<div><h2>O‘yinlar javoni</h2><p>${description} Ayrim o‘yinlar uchun ro‘yxatdan o‘tish yoki fayl yuklash kerak. Sevimlilar va tanlangan mavzu shu brauzerda saqlanadi. Havolalar oxirgi marta ${checked} kuni tekshirilgan.</p></div>
<div><h3>Saralash</h3><p>Har kuni janrlardan yangi o‘yinlar tavsiya qilinadi. Mashhurlik X va YC platformalaridagi ko‘rishlar va yoqtirishlarga asoslanadi.</p></div>
<div><h3>Mualliflar</h3><p>O‘zbekcha katalog muallifi — Janob Sardor. Har bir kartada o‘yin manbasi va ma’lum bo‘lsa, yaratuvchisi ko‘rsatilgan. Kino mavzusidagi kengaytirilgan rasmlar o‘yindan farq qilishi mumkin.</p></div>
</div>
<nav class="genre-directory" aria-label="Janrlar bo‘yicha o‘yinlar">
<h3>Janrlar</h3>
<div class="genre-links">${orderedGenres.map((s) => `<a href="genre/${id(s.name)}/">${esc(s.name)} (${s.items.length})</a>`).join('')}</div>
</nav>
<div class="foot"><a href="contact/">Aloqa</a><a href="licenses.html">Litsenziyalar va manbalar</a><a href="#top">Yuqoriga ${icon('up')}</a></div>
</div></footer>`;
const playExternal = 'target="_blank" rel="nofollow noopener"';
function spotlightActions(game) {
  const link = game ? `href="play/${esc(game.slug)}/" aria-label="${esc(game.launchLabel)} — ${esc(game.title)} yangi varaqda ochiladi"` : '';
  const save = game ? `data-bookmark="${esc(game.slug)}" aria-label="Saqlash — ${ esc(game.title)}"` : '';
  return `<div class="spotlight-actions ${game ? 'feature-links' : 'pick-actions'}">
    <a class="primary ${game ? 'feature-play' : 'pick-play'}" ${link} ${playExternal}>${icon('play')}<span>${esc(game?.launchLabel || 'O‘ynash')}</span></a>
    <button class="${game ? 'feature-save interactive' : 'pick-save'}" type="button" aria-pressed="false" ${save}>${icon('heart')}<span>Saqlash</span></button>
    <button class="shuffle interactive" ${game ? '' : 'id="next-pick"'} type="button" aria-label="Boshqa o‘yin tanlash">${icon('shuffle')}Boshqasi</button>
  </div>`;
}
const genrePick = `<template id="genre-template">
<section id="genre-pick" aria-labelledby="genre-title">
  <div class="pick-layout wrap">
    <div class="pick-copy">
      <div class="spotlight-text">
        <div aria-live="polite" aria-atomic="true">
          <p class="pick-label"><span class="pick-genre"></span><span class="pick-kind">Tasodifiy tanlov</span></p>
          <h1 id="genre-title"></h1>
        </div>
        <p class="pick-description"></p>
      </div>
      ${spotlightActions()}
    </div>
    <button type="button" class="pick-art" aria-haspopup="dialog"><span class="preview-label">${icon('inspect')}Ko‘rish</span></button>
  </div>
</section>
</template>`;
// Keep a genre's full list and direct detail links available without JavaScript.
// The rest of the library stays inert until search, filters and navigation are ready.
const library = (items, sidebar, meta) => `<section id="games" tabindex="-1" class="wrap library" aria-labelledby="heading">
${meta ? `<div class="genre-intro"><h1>${esc(meta.heading)}</h1><p>${esc(meta.intro)}</p></div>` : ''}
<div class="toolbar">
<h2 id="heading"><span id="section-title">O‘yinlar</span> <span id="count">${items.length}</span></h2>
<div class="filters interactive">
<label class="select">${icon('layers')}
<select id="model" autocomplete="off" aria-label="Model bo‘yicha saralash">
<option value="">Barcha modellar</option>
${models.map((m) => `<option>${esc(m)}</option>`).join('\n')}
</select>${icon('down')}</label>
<label class="select">${icon('controls')}<select id="inputs" autocomplete="off" aria-label="Boshqaruv bo‘yicha saralash">
<option value="">Boshqaruv</option>
<optgroup label="Tasdiqlangan usullar">
${inputTypes.filter((type) => Object.values(playInfo).some((entry) => entry.inputs?.includes(type))).map((type) => `<option>${type}</option>`).join('\n')}
</optgroup>
</select>${icon('down')}</label>
<label class="select">${icon('sort')}<select id="sort" autocomplete="off" aria-label="O‘yinlarni saralash">
<option value="featured">Tavsiya</option>
<option value="popular">Ommabop</option>
<option value="random">Tasodifiy</option>
<option value="az">Nomi A–Z</option>
<option value="za">Nomi Z–A</option>
</select>${icon('down')}</label>
<div class="views" role="group" aria-label="Ko‘rinish">
<button type="button" aria-label="Kataklar" title="Kataklar" aria-pressed="true" data-view="grid">${icon('grid')}</button>
<button type="button" aria-label="Ro‘yxat" title="Ro‘yxat" aria-pressed="false" data-view="list">${icon('list')}</button>
</div>
</div>
</div>
${sidebar ? '' : rail}
<div class="feedback" hidden><span id="summary"></span><button class="reset" type="button">Filtrlarni tozalash</button><button id="show-pick" type="button" hidden>${icon('up')}Tanlovni ko‘rish</button></div>
<p id="status" class="sr" role="status"></p>
<div id="catalog" class="catalog" data-title="${esc(title)}" data-leaders="${leaders.length}" data-daily="${JSON.stringify(daily)}">
${items.map(game => meta ? card(game, featured.indexOf(game), true) : cards.get(game)).join('\n')}
</div>${meta ? `
<template id="other-genres">
${featured.filter(game => game.genre !== items[0].genre).map(game => cards.get(game)).join('\n')}
</template>` : ''}
<div class="empty" hidden>
${icon('search')}<h3></h3><p></p>
<button class="primary" type="button" id="search-all" hidden></button>
<button class="reset primary" type="button">Filtrlarni tozalash</button>
</div>
<div class="pagination" hidden><button type="button" id="more">Yana ko‘rsatish ${icon('down')}</button> <span id="progress"></span></div>
</section>`;

const pixel = ({ brand, controls, nav, search, surprise, switcher }) => `<header class="mast">
<div class="wrap bar">
${brand}
${nav}
${search}
${switcher}

</div>
</header>
<main>
<section class="hero" aria-labelledby="hero-title">
<picture>
<source media="(max-width: 590px)" srcset="${asset('horizon-mobile.webp')}">
<img class="landscape" src="${asset('horizon.webp')}" fetchpriority="high" width="2172" height="724" alt="">
</picture>
<div class="wrap intro">
<h1 id="hero-title">O‘yinlar <span>javoni</span></h1>
<p><strong>${games.length} ta o‘yin va demo</strong>ni kashf eting.</p>
${surprise}
</div>
</section>
${controls}
</main>`;

// Every entry point includes one complete, crawlable catalogue. The other
// layouts only need a header and cover with slots for the live controls.
const layouts = [
  { name: 'cinema', label: 'Kino', render: cinema, scheme: 'dark', font: 'fonts/barlow-condensed.woff2' },
  { name: 'pixel', label: 'Piksel', render: pixel, scheme: 'dark', font: 'fonts/jersey-10.woff2' },
  { name: 'press', label: 'Gazeta', render: press, scheme: 'light', font: 'styles/press/anton.woff2' },
  { name: 'cloud', label: 'Bulut', render: cloud, scheme: 'light', font: 'fonts/fredoka.woff2' },
];
// The navigation and browser tab share the same cache-versioned SVG.
const logos = Object.fromEntries(layouts.map(({ name }) => {
  const file = name === 'pixel' ? 'favicon.svg' : `icons/gamepad-${name}.svg`;
  writeFileSync(docs(file), gamepad(name));
  return [name, asset(file)];
}));
const brand = (name, home = false) => `<a class="brand" href="${home ? (name === 'cinema' ? './' : `./?theme=${name}`) : `${name}.html`}" aria-label="O‘yinlar javoni bosh sahifasi">
  <img class="brand-mark" src="${logos[name]}" width="48" height="45" alt="">
  <span class="wordmark"><span>O‘yinlar</span> <b>javoni</b></span>
</a>`;
const switcher = (active) => `<div class="theme-switcher interactive">
<button id="theme-toggle" type="button" aria-label="Mavzu tanlash" aria-expanded="false" aria-controls="theme-panel" title="Mavzu tanlash">${icon('palette')}<span>Mavzu</span>${icon('down')}</button>
<div id="theme-panel" role="group" aria-labelledby="theme-title" hidden>
<div class="theme-head"><h2 id="theme-title">Mavzu tanlang</h2><button type="button" id="theme-close" aria-label="Mavzularni yopish">${icon('close')}</button></div>
<div class="theme-options">
${layouts.map(({ name, label }) => `<button type="button" data-theme-choice="${name}" aria-pressed="${active === name}">
<span>${label}${icon('check')}</span>
</button>`).join('\n')}
</div>
</div>
</div>`;

function page(layout, primary = false, genre = null) {
  const meta = genre && genreMeta.get(genre.name);
  const pageTitle = meta?.title ?? title;
  const pageDescription = meta?.description ?? description;
  const canonical = meta?.canonical ?? SITE;
  const { name, scheme, font } = layout;
  const parts = { nav, search, surprise, switcher: switcher(name), controls: library(genre?.items ?? featured, name === 'cloud', meta) };
  const slots = Object.fromEntries(Object.keys(parts).map((key) => [key, `<template data-slot="${key}"></template>`]));
  const shell = ({ name, render }, active) => render({
    games, genres, covers, spotlight, esc, icon, asset, external, spotlightActions, brand: brand(name, primary), rail: active ? rail : '', ...(active ? parts : slots),
  });
  const templates = layouts.map((option) =>
    `<template id="layout-${option.name}" data-scheme="${option.scheme}">${option === layout ? '' : shell(option, false)}</template>`
  ).join('\n');
  const html = `<!doctype html>
<html lang="uz" data-theme="${name}"${primary ? ` data-home data-root="${genre ? '../../' : './'}"${genre ? ' class="in-genre"' : ''}` : ''}>
<head>
<meta charset="utf-8"><meta name="author" content="Janob Sardor">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="${scheme}">${primary ? '' : '\n<meta name="robots" content="noindex">'}
${SITE ? '<link rel="canonical" href="'+esc(canonical)+'">' : ''}
<title>${esc(pageTitle)}</title>
<meta name="description" content="${esc(pageDescription)}">
<meta property="og:site_name" content="O‘yinlar javoni">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(pageTitle)}">
<meta property="og:description" content="${esc(pageDescription)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(pageTitle)}">
<meta name="twitter:description" content="${esc(pageDescription)}">
<link rel="icon" href="${logos[name]}" type="image/svg+xml">${primary ? `\n<script>(()=>{try{const t=new URLSearchParams(location.search).get('theme')||localStorage.getItem('javon:theme');if(t&&t!=='cinema'&&['pixel','press','cloud'].includes(t)){const root=document.documentElement;root.dataset.pendingTheme=t;setTimeout(()=>delete root.dataset.pendingTheme,600)}}catch{}})();</script>` : ''}
<link rel="preload" as="font" href="${font}" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('style.css')}">
${layouts.filter((layout) => layout.name !== 'pixel').map(({ name: key }) =>
  `<link rel="stylesheet" data-style="${key}" href="${asset('styles/' + key + '.css')}" media="${key === name ? 'all' : 'not all'}">`
).join('\n')}
<link rel="stylesheet" href="${asset('styles/themes.css')}">
<link rel="stylesheet" href="${asset('styles/genre-pick.css')}">
<link rel="stylesheet" href="${asset('styles/library.css')}">
<link rel="stylesheet" href="${asset('styles/genre-menu.css')}">
<link rel="stylesheet" href="${asset('styles/preview.css')}">
<script src="${asset('themes.js')}" defer></script>
<script src="${asset('styles/cinema.js')}" defer></script>
<script src="${asset('preview.js')}" defer></script>
<script src="${asset('app.js')}" defer></script>
<script src="${asset('genre-menu.js')}" defer></script>
</head>
<body id="top">
${sprite}
<a class="skip" href="#games">O‘yinlarga o‘tish</a>
${templates}
${shell(layout, true)}
${footer}
${genrePick}
${genreMenu({ icon, esc, genres })}
${gamePreview({ icon, external, esc })}
</body>
</html>
`;
  // Relative assets also work on subdirectory hosts. Keep SVG fragment references local.
  return genre ? html.replace(/ (href|src|srcset|data-cover)="(?![a-z]+:|[/#"])(?:\.\/)?/gi, ' $1="../../') : html;
}
const published = games.map(game => {
  const signal = signals.get(game.source);
  const image = previews.get(game.slug)?.src.split('?')[0];
  return { ...game, image, likes: signal?.likes ?? null, views: signal?.views ?? null,
    metrics_source: signal?.network ?? null, metrics_retrieved: signal?.retrievedAt ?? null };
});
writeFileSync(docs('games.json'), JSON.stringify(published, null, 1) + '\n');
for (const layout of layouts) writeFileSync(docs(layout.name + '.html'), page(layout));
writeFileSync(docs('index.html'), page(layouts.find((layout) => layout.name === 'cinema'), true));

const pageAssets = { cssPath: asset('styles/pages.css'), logoPath: logos.cinema,
  pagesJs: asset('pages.js'), logos, asset, switcher };
extras({docs,games,esc,references,asset,SITE,id,genres,covers,previews});
for (const genre of orderedGenres) {
  const dir = docs(path.join('genre', id(genre.name)));
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), page(layouts[0], true, genre));
}
const genreMap = new Map(orderedGenres.map((g) => [g.name, g.items]));
for (const game of featured) {
  const sameGenre = genreMap.get(game.genre) || [];
  // Walk the genre in a ring. Each entry receives the same number of inbound links.
  const pos = sameGenre.indexOf(game);
  const related = sameGenre.slice(pos + 1).concat(sameGenre.slice(0, pos)).slice(0, 6);
  const dir = docs(path.join('game', game.slug));
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), renderGamePage({
    game, related, genreCount: sameGenre.length, totalGames: games.length, SITE, id, category,
    previews, covers, playInfo, signals, sourceLabels, ...pageAssets,
    sprite, icon, esc, external,
  }));
  const playDir = docs(path.join('play', game.slug));
  mkdirSync(playDir, { recursive: true });
  writeFileSync(path.join(playDir, 'index.html'), renderPlayPage({
    game, logoPath: logos.cinema, esc,
  }));
}
// Prune obsolete generated pages only after successful generation. Never wipe a tree.
for (const [section, live] of [['genre', new Set(genres.map(g => id(g.name)))], ['game', slugs], ['play', slugs]]) {
  for (const dir of readdirSync(docs(section), { withFileTypes: true })) {
    if (!dir.isDirectory() || live.has(dir.name)) continue;
    const folder = docs(path.join(section, dir.name));
    const file = path.join(folder, 'index.html');
    if (!existsSync(file)) continue;
    const old = readFileSync(file, 'utf8');
    if (old.includes('O‘yinlar javoni') && (section === 'play'
      ? old.includes('id="direct-launch"') : old.includes(`href="${SITE}${section}/${dir.name}/"`))) {
      unlinkSync(file);
      if (!readdirSync(folder).length) rmdirSync(folder);
    }
  }
}
writeFileSync(docs('_headers'), [
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '',
  '/fonts/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '',
  '/styles/*',
  '  Cache-Control: public, max-age=2592000',
  '',
  '/icons/*',
  '  Cache-Control: public, max-age=2592000',
  '',
  '/panoramas/*',
  '  Cache-Control: public, max-age=2592000',
  '',
  '/previews/*',
  '  Cache-Control: public, max-age=2592000',
  '',
  '/shots/*',
  '  Cache-Control: public, max-age=2592000',
  '',
].join('\n'));
// A link check is not a page edit. Omit optional lastmod until revision dates are recorded.
if(SITE){
 const links=['','licenses.html','contact/',...genres.map(s=>'genre/'+id(s.name)+'/'),...games.map(g=>'game/'+g.slug+'/')];
 writeFileSync(docs('sitemap.xml'),'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+links.map(s=>'<url><loc>'+esc(SITE+s)+'</loc></url>').join('')+'</urlset>');
} else if(existsSync(docs('sitemap.xml'))) unlinkSync(docs('sitemap.xml'));
writeFileSync(docs('robots.txt'),'User-agent: *\nAllow: /\n'+(SITE?'Sitemap: '+SITE+'sitemap.xml':''));
console.log(games.length+' ta o‘yin, '+genres.length+' ta janr tayyor.');
