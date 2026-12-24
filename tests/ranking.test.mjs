import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { engagementBySource, rankGames } from '../scripts/ranking.mjs';

const load = name => JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url)));
const games = load('games');
const curation = load('curation');
const snapshot = load('engagement');
const result = rankGames(games, curation, snapshot);
const slugs = rows => rows.map(g => g.slug);
const genres = new Set(games.map(g => g.genre));

test('the library is a permutation and ignores all old like counts', () => {
  const changed = games.map((g, i) => ({ ...g, likes: (i * 78901) % 43210 }));
  const alternative = rankGames(changed, curation, snapshot);
  for (const mode of ['featured', 'popular', 'spotlight']) {
    assert.deepEqual(slugs(result[mode]), slugs(alternative[mode]));
    if (mode !== 'spotlight') assert.deepEqual(slugs(result[mode]).sort(), slugs(games).sort());
  }
  assert.deepEqual(result.rotations, alternative.rotations);
});

test('every daily page includes two games per genre without repeated creators or sources', () => {
  assert.equal(result.leaders.length, genres.size);
  assert.ok(result.leaders.slice(0, 4).every(g => curation.openingCandidates.includes(g.slug)));
  const bySlug = new Map(games.map(g => [g.slug, g]));
  for (const rotation of result.rotations) {
    const second = rotation.map(id => bySlug.get(id));
    const firstPage = [...result.leaders, ...second];
    assert.equal(firstPage.length, 24);
    assert.deepEqual(new Set(second.map(g => g.genre)), genres);
    assert.equal(new Set(firstPage.map(g => g.source)).size, 24);
    assert.equal(new Set(firstPage.map(g => g.maker_url || g.maker || g.slug)).size, 24);
    assert.ok(firstPage.every(g => !curation.defer.includes(g.slug)));
  }
  assert.ok(new Set(result.rotations.flat()).size > 36);
});

test('X views, X likes and YC likes have independent distributions and ties share a rank', () => {
  const x = n => 'https://x.com/demo/status/' + n;
  const yc = n => 'https://astra-games.ycombinator.com/g/test-' + n;
  const retrievedAt = '2026-12-20T00:00:00Z';
  const order = [
    [x(1), 0, 900], [x(2), 60, 300], [x(3), 850, 100],
    [yc(1), 0], [yc(2), 0], [yc(3), 2],
  ];
  const sourceGames = order.map(([source]) => ({ source }));
  sourceGames.push({ source: x(3) }, { source: x(4) });
  const rows = Object.fromEntries(order.map(([source, likes, views]) => [source, { likes, views, retrievedAt }]));
  const signals = engagementBySource(sourceGames, rows);
  assert.equal(signals.size, 6);
  assert.equal(signals.get(x(1)).score, .4);
  assert.equal(signals.get(x(2)).score, .5);
  assert.equal(signals.get(x(3)).score, .6);
  assert.equal(signals.get(yc(1)).score, .25);
  assert.equal(signals.get(yc(2)).score, .25);
  assert.equal(signals.get(yc(3)).score, 1);
  assert.ok(!signals.has(x(4)));
  rows[x(1)].views = -1;
  assert.throws(() => engagementBySource(sourceGames, rows), /Invalid engagement/);
});

test('observations influence Featured and missing counters receive a neutral signal', () => {
  const neutral = rankGames(games, curation, {});
  const id = curation.openingCandidates.at(-1);
  const target = games.find(g => g.slug === id);
  const baseline = neutral.score(target);
  const changed = Object.fromEntries(games.filter(g => g.source.startsWith('https://x.com/')).map(game => {
    const n = game === target ? 100 : 0;
    return [game.source, { likes: n, views: n, retrievedAt: '2026-12-20T00:00:00Z' }];
  }));
  const ranked = rankGames(games, curation, changed);
  assert.ok(ranked.score(target) > baseline);
  assert.equal(ranked.featured[0].slug, id);
  assert.equal(ranked.popular[0].slug, id);
});
