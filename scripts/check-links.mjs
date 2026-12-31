// Checks that every built page has content and every internal link and anchor has a target.
// Astro logs a Markdown rendering error but still finishes the build with an empty page.
import fs from 'node:fs';
import path from 'node:path';
import { base, site } from '../site.config.mjs';

const dist = path.resolve(import.meta.dirname, '../dist');
const files = fs.globSync('**/*.{html,md,txt}', { cwd: dist }).map(file => file.replaceAll('\\', '/'));
const ids = new Map();
const read = file => fs.readFileSync(path.join(dist, file), 'utf8');
const anchors = file => {
  if (!ids.has(file)) ids.set(file, new Set([...read(file).matchAll(/\sid="([^"]+)"/g)].map(match => match[1])));
  return ids.get(file);
};
const broken = new Set();
let count = 0;
for (const file of files) {
  const html = file.endsWith('.html');
  if (html && file !== '404.html' && !/sl-markdown-content[^>]*>\s*<(?!\/div)/.test(read(file))) broken.add(`${file}: the page has no content`);
  for (const [, raw] of read(file).matchAll(html ? /<a\s[^>]*?href="([^"]+)"/g : /\]\(([^)\s]+)\)/g)) {
    const url = new URL(raw.replaceAll('&amp;', '&'), `${site}${base}/${file.replace(/index\.html$/, '')}`);
    if (url.origin !== new URL(site).origin) continue;
    count++;
    const inside = url.pathname.startsWith(`${base}/`);
    let target = decodeURIComponent(url.pathname.slice(base.length + 1));
    if (target === '' || target.endsWith('/')) target += 'index.html';
    if (!inside || !fs.existsSync(path.join(dist, target))) broken.add(`${file}: ${raw}`);
    else if (url.hash && target.endsWith('.html') && !anchors(target).has(decodeURIComponent(url.hash.slice(1)))) broken.add(`${file}: ${raw} (no such heading)`);
  }
}
for (const link of [...broken].slice(0, 50)) console.error(link);
console.log(`${count} internal links in ${files.length} files, ${broken.size} problems`);
process.exit(broken.size ? 1 : 0);
