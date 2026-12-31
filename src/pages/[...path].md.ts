import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { text, toMarkdown } from '../markdown';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection('docs')).filter(page => page.id !== 'index' && page.id !== '404').map(page => ({ params: { path: page.id }, props: { page } }));
export const GET: APIRoute = ({ props }) => text(toMarkdown(props.page), 'text/markdown');
