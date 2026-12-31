import type { APIRoute } from 'astro';
import { guides, text, toMarkdown } from '../markdown';

export const GET: APIRoute = async () => text((await guides()).map(toMarkdown).join('\n---\n\n'));
