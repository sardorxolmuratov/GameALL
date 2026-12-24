import {mkdirSync,writeFileSync} from 'node:fs';
export function genreMetadata({genreObj:{name,items},SITE,id}){
 const intro = `${name} janridagi ${items.length} ta o‘yin va demo. O‘yin haqida bilish uchun uning rasmini bosing.`;
 return {heading:name,title:name+' | O‘yinlar javoni',description:intro,intro,canonical:SITE+'genre/'+id(name)+'/'};
}
function page(root,title,body,extra=''){
 return `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="author" content="Janob Sardor"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | O‘yinlar javoni</title><link rel="icon" href="${root}icons/gamepad-cinema.svg"><link rel="stylesheet" href="${root}styles/pages.css">${extra}</head>
<body><header><a href="${root}"><img width="38" height="36" alt="" src="${root}icons/gamepad-cinema.svg"> O‘yinlar javoni</a><a href="${root}#favorites">♡ Sevimlilar</a></header>
<main>${body}</main><footer><small>GameALL · Janob Sardor</small><a href="${root}">Katalog</a><a href="${root}licenses.html">Litsenziyalar va manbalar</a><a href="${root}contact/">Aloqa</a></footer></body></html>`;
}
export function renderGamePage({game:g,related,genreCount,id,previews,playInfo,signals,esc,SITE}){
 const art=previews.get(g.slug), s=signals.get(g.source), title=esc(g.title);

 const controls=playInfo[g.slug]?.inputs?.join(', ');
 return page('../../',title,`
 <a href="../../genre/${id(g.genre)}/">← ${esc(g.genre)} (${genreCount})</a>
 <section>${art?`<img class="cover" src="../../${art.src}" alt="${title} — ${art.label}">`:''}
 <div><small>${esc(g.model)}</small><h1>${title}</h1>
 <strong>O‘yin yaratuvchisi — Janob Sardor</strong>
 <p>${esc(g.description)}</p>${controls?`<p>Boshqaruv — ${esc(controls)}<br><small>${esc(playInfo[g.slug].evidence)}</small></p>`:''}
 ${g.accessNote?`<p><strong>${esc(g.accessNote)}</strong></p>`:''}
 <a class="play" href="../../play/${g.slug}/" target="_blank" rel="nofollow noopener">▶　${esc(g.launchLabel)}</a>
 <button data-save="${g.slug}" hidden>♡ Saqlash</button>
 <p><small>${esc(new URL(g.url).hostname)} yangi varaqda ochiladi</small></p>
 <a href="${esc(g.source)}">Manba ↗</a>　<a href="../../licenses.html#art-${g.slug}">Mualliflik ma’lumotlari</a>
 ${s?`<p><small>${s.network.toUpperCase()} · ${s.likes} ta yoqtirish ${s.views!=null?' · '+s.views+' marta ko‘rilgan':''} · ${esc(s.retrievedAt.slice(0,10))}</small></p>`:''}
 </div></section><h2>Shu janrdagi boshqa o‘yinlar</h2><div class="grid">${related.map(r=>`<a href="../${r.slug}/">${previews.has(r.slug)?`<img loading="lazy" src="../../${previews.get(r.slug).src}" alt="">`:''}${esc(r.title)}</a>`).join('')}</div>
 <script src="../../pages.js"></script>`,`<meta name="description" content="${esc(g.description)}">`+(SITE?`<link rel="canonical" href="${esc(SITE)}game/${g.slug}/">`:''));
}
export function renderPlayPage({game:g,esc}){
 return `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="author" content="Janob Sardor"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(g.title)} · GameHub</title></head><body><div data-game-destination="${esc(g.url)}"></div><script type="module" src="/gate/gate.js"></script><noscript>O‘yinga kirish uchun JavaScript kerak.</noscript></body></html>`;
}
export function extras({docs,games,esc,references,SITE}){
 const email=process.env.CONTACT_EMAIL||'';
 mkdirSync(docs('contact'),{recursive:true});
 writeFileSync(docs('contact/index.html'),page('../','Aloqa',`<h1>Aloqa</h1><p>Yangi o‘yin taklif qilish, xato haqida xabar berish yoki rasmni olib tashlashni so‘rash uchun o‘yin nomi, sahifa havolasi va izohingizni yuboring.</p>${email?`<a href="mailto:${esc(email)}">${esc(email)}</a>`:'<p>Aloqa manzili hali kiritilmagan.</p>'}`));
 writeFileSync(docs('404.html'),page(esc(SITE||'/'),'Sahifa topilmadi','<h1>404</h1><p>Bu sahifa topilmadi. Katalogdan o‘yinni qayta izlab ko‘ring.</p>'));
 writeFileSync(docs('licenses.html'),page('./','Litsenziyalar',`<h1>Litsenziyalar va manbalar</h1>
 <p>Dastur kodi — <a href="MIT.txt">MIT</a>. Katalog <a href="https://awesomeastra.games/">Awesome Astra Games</a> ishtirokchilari va moyan (© 2026) materiallari asosida o‘zbekchaga tarjima qilindi. Tavsiflar qisqartirildi, sahifalar va bezaklar o‘zgartirildi. Matnlar <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> asosida tarqatiladi.</p>
 <p>O‘yinlar, rasmlar, belgilar va tashqi xizmatlar huquqlari o‘z egalariga tegishli. Ayrim panoramalar sun’iy intellekt yordamida kengaytirilgan. <a href="game-art-MIT.txt">Rasmlar uchun MIT shartlari</a> · <a href="contact/">Tuzatish yoki olib tashlash</a></p>
 <p>Shriftlar — ${['barlow-condensed','fredoka','inter','jersey-10','space-grotesk','anton'].map(f=>`<a href="${f==='anton'?'styles/press':'fonts'}/${f}-OFL.txt">${f}</a>`).join(' · ')}</p>
 <h2>O‘yinlar va rasmlar</h2>${games.map(g=>{const r=references[g.slug];return `<article id="art-${g.slug}"><a href="game/${g.slug}/">${esc(g.title)}</a> — ${g.maker_url?`<a href="${esc(g.maker_url)}">${esc(g.maker || 'Asl muallif')}</a>`:esc(g.maker||'Yaratuvchi noma’lum')} · <a href="${esc(g.source)}">Manba</a>${r?` · <a href="${esc(r.source)}">Rasm manbasi</a>`:''}${r?.asset?` · <a href="${esc(r.asset)}">Asl fayl</a>`:''}</article>`}).join('')}`));
}
