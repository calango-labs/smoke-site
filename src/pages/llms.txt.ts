import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import engine from '../../engine.json';
import { base, engineRepo, samplesRepo, site } from '../../site.config.mjs';
import { guides, markdownUrl, text } from '../markdown';

export const GET: APIRoute = async () => {
  const list = async (section: string) => (await guides(section)).map(page => `- [${page.data.title}](${markdownUrl(page.id)}): ${page.data.description}`).join('\n');
  const namespaces = (await getCollection('docs')).filter(page => /^reference\/[^/]+$/.test(page.id)).sort((a, b) => a.id < b.id ? -1 : 1);
  return text(`# Smoke Engine

> A modular 3D engine in C# for .NET 11. Games are plain C# projects without an editor. They run on Windows and macOS with Vulkan, and their logic can be tested without a window.

This documentation describes ${engine.version ? `version ${engine.version}` : 'an unreleased preview'}, engine commit ${engine.commit}. If your game uses another commit, trust the engine source. Use Calango.Smoke for games, Calango.Smoke.Testing for tests and Calango.Smoke.Cli for the command line. The NuGet package named "Smoke" is an unrelated project.

Rules that the compiler does not check: add entities only in Load. By default, Update runs in fixed steps of 1/60 second, not once per frame. Units are metres, seconds and radians. Y is up and forward is -Z.

## Start

${await list('start')}

## Guides

${await list('guides')}

## Engine

${await list('engine')}

## API reference

Each namespace page lists its types. A type page lists its members and signatures.

${namespaces.map(page => `- [${page.data.title}](${markdownUrl(page.id)})`).join('\n')}

## Optional

- [All guides in one file](${site}${base}/llms-full.txt)
- [Engine source](${engineRepo})
- [Samples](${samplesRepo})
`);
};
