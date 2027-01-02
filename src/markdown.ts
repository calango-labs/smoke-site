import { getCollection, type CollectionEntry } from 'astro:content';
import { base, engineSource, site } from '../site.config.mjs';

type Page = CollectionEntry<'docs'>;
const sections = ['start', 'guides', 'engine', 'reference'];
const guideOrder = ['create-a-game', 'ai-agents', 'samples', 'framework', 'game-loop', 'scenes', 'camera', 'input', 'ui', 'subsystems', 'physics', 'navigation', 'audio', 'models', 'animation', 'graphics', 'saving', 'testing', 'publish', 'limits', 'architecture'];
const name = (page: Page) => page.id.split('/').at(-1)!;

export const isReference = (page: Page) => page.id === 'reference' || page.id.startsWith('reference/');
export const markdownUrl = (id: string) => `${site}${base}/${id}.md`;

/** Written pages in reading order, without the landing page and the generated reference. */
export async function guides(section?: string) {
  const pages = (await getCollection('docs')).filter(page => sections.includes(page.id.split('/')[0]) && !isReference(page));
  return pages.filter(page => !section || page.id.startsWith(`${section}/`)).sort((a, b) => guideOrder.indexOf(name(a)) - guideOrder.indexOf(name(b)));
}

/** The page source with links that work outside the site. Links to other pages point to their Markdown version. */
export function toMarkdown(page: Page) {
  const body = (page.body ?? '').replaceAll('](/source/', `](${engineSource}`).replace(/\]\((\/[^)#]*)(#[^)]*)?\)/g, (_, path: string, hash = '') =>
    `](${site}${base}${path.length > 1 && path.endsWith('/') ? `${path.slice(0, -1)}.md` : path}${hash})`);
  return `# ${page.data.title}\n\n${page.data.description ? `> ${page.data.description}\n\n` : ''}${body.trim()}\n`;
}

export const text = (content: string, type = 'text/plain') => new Response(content, { headers: { 'Content-Type': `${type}; charset=utf-8` } });
