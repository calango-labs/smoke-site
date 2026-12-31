import engine from './engine.json' with { type: 'json' };

// The published address. For a custom domain, set site to it and base to ''.
export const site = 'https://calango-labs.github.io';
export const base = '/smoke-site';
export const engineRepo = 'https://github.com/calango-labs/smoke-engine';
export const samplesRepo = 'https://github.com/calango-labs/smoke-samples';
// Reference pages link to /source/<file>, so that a new engine commit does not change every page.
export const engineSource = `${engineRepo}/blob/${engine.commit}/`;
