import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { satteri } from '@astrojs/markdown-satteri';
import { base, engineRepo, engineSource, samplesRepo, site } from './site.config.mjs';

// Pages link to each other as /guides/input/ and to engine files as /source/<file>. Complete both when they are rendered.
const baseLinks = {
  name: 'base-links',
  element: {
    filter: ['a'],
    visit(node, context) {
      const href = node.properties?.href;
      if (typeof href === 'string' && href.startsWith('/source/'))
        context.setProperty(node, 'href', engineSource + href.slice(8));
      else if (typeof href === 'string' && /^\/(?!\/)/.test(href) && !href.startsWith(`${base}/`))
        context.setProperty(node, 'href', base + href);
    },
  },
};

const reference = new URL('./src/content/docs/reference/', import.meta.url);
const namespaces = fs.readdirSync(reference, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => ({
  label: /^title: (.+)$/m.exec(fs.readFileSync(new URL(`${entry.name}/index.md`, reference), 'utf8'))[1],
  slug: `reference/${entry.name}`,
}));

export default defineConfig({
  site,
  base: base || '/',
  trailingSlash: 'always',
  markdown: { processor: satteri({ hastPlugins: [baseLinks] }) },
  integrations: [starlight({
    title: 'Smoke Engine',
    description: 'A modular C# 3D engine for building games with AI coding agents.',
    logo: { src: './src/assets/smoke-logo.webp', replacesTitle: false },
    favicon: '/favicon.png',
    customCss: ['./src/styles/site.css'],
    social: [
      { icon: 'github', label: 'Engine source', href: engineRepo },
      { icon: 'seti:c-sharp', label: 'Samples', href: samplesRepo },
    ],
    components: { PageTitle: './src/components/PageTitle.astro' },
    routeMiddleware: './src/route-data.ts',
    lastUpdated: false,
    sidebar: [
      { label: 'Start', items: ['start/create-a-game', 'start/ai-agents', 'start/samples'] },
      { label: 'Game Framework', items: ['framework', 'game-loop', 'scenes', 'camera', 'input', 'ui'].map(name => `guides/${name}`) },
      { label: 'Subsystems', items: ['subsystems', 'physics', 'navigation', 'audio', 'models', 'animation', 'graphics', 'saving'].map(name => `guides/${name}`) },
      { label: 'Test and publish', items: ['guides/testing', 'guides/publish'] },
      { label: 'Engine', items: ['engine/limits', 'engine/architecture'] },
      { label: 'API reference', collapsed: true, items: ['reference', ...namespaces] },
    ],
  })],
});
