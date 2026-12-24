import { readFileSync } from 'node:fs';

// A model label means a linked post or game page names this version.
// A directory listing alone does not establish which version was used.
const { modelSources, listings } = JSON.parse(
  readFileSync(new URL('../data/claims.json', import.meta.url), 'utf8')
);

export function displayGame(game) {
  const evidence = modelSources[game.model]?.[game.slug];
  const modelVerified = Boolean(evidence && (evidence === game.source || evidence === game.url));
  // Keep access notes and descriptions specific to the reviewed release.
  const listing = listings[game.slug];
  const details = listing?.url === game.url ? listing : undefined;
  return {
    ...game,
    model: modelVerified ? game.model : 'Versiya noma’lum',
    modelVerified,
    description: details?.description ?? game.description,
    schemaType: details?.schemaType ?? 'VideoGame',
    accessNote: details?.accessNote ?? '',
    launchLabel: details?.launchLabel ?? 'O‘ynash',
  };
}
