import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync, statSync} from 'node:fs';
import path from 'node:path';
const read=f=>readFileSync(f,'utf8');
const games=JSON.parse(read('docs/games.json'));
test('Katalog, janrlar va o‘yinlar',()=>{
 const source=JSON.parse(read('data/games.json'));
 assert.equal(games.length,source.length);
 assert.equal(new Set(games.map(g=>g.slug)).size,games.length);
 assert.equal(readdirSync('docs/genre').length,new Set(games.map(g=>g.genre)).size);
 for(const g of games){
  const page=read('docs/game/'+g.slug+'/index.html');
  assert.ok(page.includes(g.description.replaceAll('&','&amp;').replaceAll('"','&quot;')),g.slug);
  assert.ok(read('docs/play/'+g.slug+'/index.html').includes(g.url.replaceAll('&','&amp;')),g.slug);
 }
});
test('O‘zbekcha sahifalar va ichki havolalar',()=>{
 const checked=new Set();
 for(const f of readdirSync('docs',{recursive:true}).filter(f=>f.endsWith('.html'))){
  const html=read(path.join('docs',f));
  assert.match(html,/<html lang="uz"/);
  assert.doesNotMatch(html,/katalog muallifi/iu);
  if(f.startsWith('game'+path.sep))assert.ok(html.includes('O‘yin yaratuvchisi — Janob Sardor'),f);
  assert.ok(html.includes('<meta name="author" content="Janob Sardor">'),f);
  assert.doesNotMatch(html,/aigameshq|github\.com\/aigameshq|star-invite|>Preview<|>Favorite<|>Play now</i);
  for(const [,url] of html.matchAll(/ (?:href|src|srcset|data-cover)="([^"]+)"/g)){
   if(/^(?:[a-z]+:|#)/i.test(url))continue;
   const local=url.split(/[?#]/)[0];
   if(!local)continue;
   let dest=path.resolve('docs',local.startsWith('/')?'':path.dirname(f),local.replace(/^\//,''));
   if(checked.has(dest))continue;
   checked.add(dest);
   assert.ok(existsSync(dest),f+' → '+url);
   if(statSync(dest).isDirectory())assert.ok(existsSync(path.join(dest,'index.html')),dest);
  }
 }
});
