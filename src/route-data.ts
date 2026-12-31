import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { base } from '../site.config.mjs';

// Tell tools that each page also exists as Markdown.
export const onRequest = defineRouteMiddleware(context => {
  const { id, entry, head } = context.locals.starlightRoute;
  if (!id || entry.data.template === 'splash') return;
  head.push({ tag: 'link', attrs: { rel: 'alternate', type: 'text/markdown', href: `${base}/${id}.md` } });
});
