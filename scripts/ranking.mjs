// Score activity within a network. Tied counters share the midpoint of their
// positions, even for zero. A missing measurement is neutral.
function percentiles(rows, field) {
  const values = rows.map(([, row]) => row[field]).filter(Number.isFinite).sort((a, b) => a - b);
  const ranks = new Map();
  for (let start = 0; start < values.length;) {
    let end = start;
    while (values[end + 1] === values[start]) end++;
    ranks.set(values[start], values.length < 2 ? 0.5 : (start + end) / (2 * (values.length - 1)));
    start = end + 1;
  }
  return value => ranks.get(value) ?? 0.5;
}

export function engagementBySource(games, snapshot) {
  const active = new Set(games.map(g => g.source));
  const networks = { x: [], yc: [] };
  for (const [url, row] of Object.entries(snapshot)) {
    if (!active.has(url)) continue;
    const network = /^https:\/\/x\.com\/\w+\/status\/\d+$/.test(url) ? 'x'
      : /^https:\/\/astra-games\.ycombinator\.com\/g\/[a-z0-9-]+$/.test(url) ? 'yc' : null;
    const valid = value => Number.isSafeInteger(value) && value >= 0;
    if (!network || !valid(row.likes) || (row.views !== undefined && (network !== 'x' || !valid(row.views))) ||
        !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(row.retrievedAt) || !Number.isFinite(Date.parse(row.retrievedAt))) {
      throw Error('Invalid engagement record for ' + url);
    }
    networks[network].push([url, row]);
  }
  const signals = new Map();
  for (const [network, rows] of Object.entries(networks)) {
    const likes = percentiles(rows, 'likes');
    const views = percentiles(rows, 'views');
    for (const [url, row] of rows) {
      const score = network === 'x' ? .6 * likes(row.likes) + .4 * views(row.views) : likes(row.likes);
      signals.set(url, { ...row, network, score });
    }
  }
  return signals;
}

const maker = g => (g.maker_url || g.maker || g.slug).toLowerCase();
const distinct = (g, chosen) => chosen.every(other => maker(g) !== maker(other) && g.source !== other.source);

// Keep a run of one series or genre from dominating the rest of the library.
function spread(ranked, leaders) {
  const rest = ranked.filter(g => !leaders.includes(g));
  const ordered = [...leaders];
  while (rest.length) {
    const recent = ordered.slice(-4);
    let index = rest.findIndex(g => g.genre !== recent.at(-1)?.genre && distinct(g, recent));
    if (index < 0) index = 0;
    ordered.push(...rest.splice(index, 1));
  }
  return ordered;
}

export function rankGames(games, selection, snapshot) {
  const signals = engagementBySource(games, snapshot);
  const bySlug = new Map(games.map(g => [g.slug, g]));
  const deferred = new Set(selection.defer);
  const reviewed = new Map();
  for (const [genre, slugs] of Object.entries(selection.shortlist)) {
    slugs.forEach((slug, index) => {
      if (bySlug.get(slug)?.genre !== genre || reviewed.has(slug) || deferred.has(slug)) {
        throw Error('Check shortlist entry ' + slug);
      }
      // A ranked genre shortlist spans 1.0 to 0.70, independent of genre size.
      reviewed.set(slug, 1 - .3 * index / Math.max(1, slugs.length - 1));
    });
  }
  const opening = new Set(selection.openingCandidates);
  for (const slug of opening) if (!reviewed.has(slug)) throw Error('Unreviewed opener ' + slug);
  for (const slug of deferred) if (!bySlug.has(slug)) throw Error('Unknown deferred game ' + slug);
  const activity = g => signals.get(g.source)?.score ?? .5;
  const score = g => .55 * (reviewed.get(g.slug) ?? (deferred.has(g.slug) ? 0 : .45)) + .45 * activity(g);
  const ranked = [...games].sort((a, b) => score(b) - score(a) || a.slug.localeCompare(b.slug, 'en'));
  const eligible = ranked.filter(g => !deferred.has(g.slug));
  const leaders = [];
  const add = g => {
    if (distinct(g, leaders) && !leaders.some(other => other.genre === g.genre)) leaders.push(g);
  };
  for (const game of eligible) {
    if (leaders.length === 4) break;
    if (opening.has(game.slug)) add(game);
  }
  for (const game of eligible) add(game);

  // A second game per genre rotates daily from the best remaining options.
  // Generate the schedule at build time so static hosting needs no API or cron.
  const pools = leaders.map(leader => eligible.filter(g =>
    g.genre === leader.genre && distinct(g, leaders)
  ).slice(0, 7)).filter(pool => pool.length);
  const rotations = Array.from({ length: 28 }, (_, day) => {
    const picks = [];
    for (const pool of pools) {
      for (let offset = 0; offset < pool.length; offset++) {
        const game = pool[(day + offset) % pool.length];
        if (distinct(game, picks)) {
          picks.push(game);
          break;
        }
      }
    }
    return picks.map(g => g.slug);
  });
  const featured = spread(ranked, leaders);
  const popular = [...games].sort((a, b) => activity(b) - activity(a) || a.slug.localeCompare(b.slug, 'en'));
  // Strada holds the permanent racing slot in Cinema.
  const permanentGenre = bySlug.get('strada-passo-sera')?.genre;
  const spotlight = eligible.filter(g => reviewed.has(g.slug) && g.genre !== permanentGenre).slice(0, 30);
  return { signals, leaders, featured, popular, rotations, spotlight, reviewed, score };
}
