// Builds the engine with XML documentation, extracts its public API with DocFX and
// writes one compact Markdown page per type under src/content/docs/reference.
// Usage: node scripts/generate-reference.mjs <engine-checkout> [version]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { engineRepo } from '../site.config.mjs';

// Backends and window hosts are implementation details of Smoke.Runtime.
const excluded = ['Smoke.Graphics.Vulkan', 'Smoke.Platform.Windows', 'Smoke.Platform.Sdl'];
const xmlWarnings = 'CS0419;CS1570;CS1571;CS1572;CS1573;CS1574;CS1580;CS1584;CS1587;CS1591;CS1658;CS1734';

const root = path.resolve(import.meta.dirname, '..');
const engineArg = process.argv[2];
if (!engineArg) throw new Error('Pass the path of an engine checkout.');
const engine = path.resolve(engineArg);
const version = process.argv[3]?.trim() || null;
const work = path.join(root, '.work');
const out = path.join(root, 'src/content/docs/reference');
const run = (file, args, cwd = root) => execFileSync(file, args, { cwd, stdio: ['ignore', 'inherit', 'inherit'] });
const git = (...args) => execFileSync('git', ['-C', engine, ...args], { encoding: 'utf8' }).trim();

if (git('status', '--porcelain', '--untracked-files=no'))
  throw new Error('The engine checkout has local changes. Generate from a clean commit.');

run('dotnet', ['build', path.join(engine, 'src/Smoke.Testing/Smoke.Testing.csproj'), '-c', 'Release', '-v', 'q', '-nologo',
  // Include the optional networking and inspection assemblies shipped on NuGet.
  '-p:SmokePack=true', '-p:GenerateDocumentationFile=true', `-p:NoWarn=${xmlWarnings.replaceAll(';', '%3B')}`]);

fs.rmSync(work, { recursive: true, force: true });
fs.mkdirSync(work, { recursive: true });
fs.writeFileSync(path.join(work, 'docfx.json'), JSON.stringify({
  metadata: [{
    src: [{
      src: path.join(engine, 'src/Smoke.Testing/bin/Release/net11.0').replaceAll('\\', '/'),
      files: ['Smoke*.dll'], exclude: excluded.map(name => `${name}.dll`),
    }, {
      // Smoke keeps its optional project reference private, so Testing does not copy it.
      src: path.join(engine, 'src/Smoke/bin/Release/net11.0').replaceAll('\\', '/'),
      files: ['Smoke.Networking.dll'],
    }],
    dest: 'api', namespaceLayout: 'flattened', memberLayout: 'samePage',
  }],
}));
run('dotnet', ['tool', 'restore']);
run('dotnet', ['docfx', 'metadata', path.join(work, 'docfx.json'), '--logLevel', 'error']);

const slug = text => text.toLowerCase().replace(/[`<>,\s]+/g, '-').replaceAll('.', '-').replace(/-+$/, '');
const api = path.join(work, 'api');
const namespaces = new Map();
const urls = new Map();
const types = [];
for (const file of fs.readdirSync(api).filter(name => name.endsWith('.yml') && name !== 'toc.yml')) {
  const { items } = parse(fs.readFileSync(path.join(api, file), 'utf8'));
  const [type, ...members] = items;
  if (type.type === 'Namespace') continue;
  const local = type.uid.slice(type.namespace.length + 1);
  type.url = `/reference/${slug(type.namespace)}/${slug(local)}/`;
  urls.set(type.uid, type.url);
  for (const member of members) urls.set(member.uid, type.url);
  if (!namespaces.has(type.namespace)) namespaces.set(type.namespace, []);
  namespaces.get(type.namespace).push(type);
  types.push({ type, members });
}

const decode = text => text.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&');
const shortName = uid => uid.replace(/\(.*$/, '').replace(/`+\d+/g, '').split('.').slice(-1)[0].replace('#ctor', 'constructor');
const link = uid => {
  const name = /^[^(]+/.exec(uid)[0];
  const type = types.find(entry => entry.type.uid === name);
  const label = type ? type.type.name : uid.startsWith('System.') ? shortName(uid) : name.replace(/`+\d+/g, '').split('.').slice(-2).join('.').replace('.#ctor', '');
  return urls.has(uid) ? `[\`${label}\`](${urls.get(uid)})` : `\`${label}\``;
};

// XML comments arrive as an HTML fragment. Protect the generated Markdown, then escape everything else.
function prose(html) {
  if (!html) return '';
  const kept = [];
  const keep = text => `\u0001${kept.push(text) - 1}\u0002`;
  let text = html
    .replace(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g, (_, code) => keep(`\n\n\`\`\`csharp\n${decode(code).trim()}\n\`\`\`\n\n`))
    .replace(/<xref href="([^"]+)"[^>]*>[\s\S]*?<\/xref>/g, (_, uid) => keep(link(decode(decodeURIComponent(uid)))))
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/g, (_, code) => keep(`\`${decode(code)}\``))
    .replace(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, label) => keep(href.includes('/language-reference/') ? `\`${label}\`` : `[${label}](${href})`))
    .replace(/<li>/g, '\n- ').replace(/<\/?(ul|ol|p|br|li|div|span|em|strong|b|i)[^>]*>/g, match => /^<\/?p/.test(match) ? '\n\n' : match === '</ul>' ? '\n\n' : '');
  text = decode(text).replace(/[ \t]*\n(?!\n|- )[ \t]*/g, (match, offset, all) => all[offset - 1] === '\n' ? '\n' : ' ')
    .replace(/[\\*_\[\]<`|]/g, match => match === '<' ? '&lt;' : `\\${match}`);
  return text.replace(/\u0001(\d+)\u0002/g, (_, index) => kept[index]).replace(/\n{3,}/g, '\n\n').trim();
}
const plain = html => prose(html).replace(/\[`?([^\]`]+)`?\]\([^)]*\)/g, '$1').replace(/[`\\]/g, '').replaceAll('&lt;', '<').replace(/\s+/g, ' ').trim();
const firstSentence = text => (/^.*?[.!?](?=\s|$)/.exec(text)?.[0] ?? text).slice(0, 300);
const code = text => `\`\`\`csharp\n${text}\n\`\`\``;

const noise = /^(Equals|GetHashCode|ToString|PrintMembers|Deconstruct|operator (==|!=))\b/;
const groups = [['Constructor', 'Constructors'], ['Field', 'Fields'], ['Property', 'Properties'], ['Method', 'Methods'], ['Event', 'Events'], ['Operator', 'Operators']];

function memberBody(member) {
  const lines = [code(member.syntax.content), prose(member.summary)];
  const details = [];
  for (const parameter of member.syntax.parameters ?? [])
    if (parameter.description) details.push(`- \`${parameter.id}\`: ${prose(parameter.description)}`);
  if (member.syntax.return?.description) details.push(`- Returns: ${prose(member.syntax.return.description)}`);
  for (const exception of member.exceptions ?? []) details.push(`- Throws ${link(exception.type)}: ${prose(exception.description)}`);
  if (details.length) lines.push(details.join('\n'));
  if (member.remarks) lines.push(prose(member.remarks));
  return lines.filter(Boolean).join('\n\n');
}
const documented = member => member.summary || member.remarks || member.exceptions?.length ||
  member.syntax.return?.description || member.syntax.parameters?.some(parameter => parameter.description);

function typePage({ type, members }) {
  const summary = plain(type.summary);
  const kind = type.type.toLowerCase();
  const lines = [
    '---', `title: ${JSON.stringify(type.name)}`,
    `description: ${JSON.stringify(firstSentence(summary) || `Public ${kind} in ${type.namespace}.`)}`,
    'editUrl: false', 'prev: false', 'next: false', '---', '',
    `Namespace [\`${type.namespace}\`](/reference/${slug(type.namespace)}/), assembly \`${type.assemblies[0]}\`${type.source?.href ? `, [source](${type.source.href.replace(/^.*?\/blob\/.*?\/src\//, '/source/src/')})` : ''}`,
  ];
  if (type.summary) lines.push('', prose(type.summary));
  lines.push('', code(type.syntax.content));
  if (type.remarks) lines.push('', prose(type.remarks));
  for (const parameter of type.syntax.typeParameters ?? [])
    if (parameter.description) lines.push('', `- \`${parameter.id}\`: ${prose(parameter.description)}`);

  if (type.type === 'Enum') {
    lines.push('', '## Values', '');
    for (const field of members) lines.push(`- \`${field.syntax.content}\`${field.summary ? `: ${prose(field.summary)}` : ''}`);
  } else {
    for (const [name, heading] of groups) {
      const group = members.filter(member => member.type === name && member.syntax?.content && (documented(member) || !noise.test(member.name)));
      if (!group.length) continue;
      lines.push('', `## ${heading}`);
      for (const member of group.filter(documented)) lines.push('', `### ${prose(member.name.replaceAll('<', '&lt;'))}`, '', memberBody(member));
      const bare = group.filter(member => !documented(member));
      if (bare.length) {
        if (bare.length < group.length) lines.push('', 'Signatures without a description:');
        lines.push('', code(bare.map(member => member.syntax.content).join('\n')));
      }
    }
  }

  const inherited = new Map();
  for (const uid of type.inheritedMembers ?? []) {
    if (uid.startsWith('System.')) continue;
    const base = [...namespaces.values()].flat().filter(candidate => uid.startsWith(`${candidate.uid}.`)).sort((a, b) => b.uid.length - a.uid.length)[0];
    if (!base) continue;
    if (!inherited.has(base)) inherited.set(base, new Set());
    inherited.get(base).add(shortName(uid));
  }
  if (inherited.size) {
    lines.push('', '## Inherited members', '');
    for (const [base, names] of inherited) lines.push(`- From ${link(base.uid)}: ${[...names].map(name => `\`${name}\``).join(', ')}`);
  }

  const related = new Set();
  const collect = uid => { for (const [name] of (uid ?? '').matchAll(/Smoke(?:\.\w+)+(?:`\d+)?/g)) if (name !== type.uid && urls.has(name)) related.add(name); };
  for (const item of [type, ...members]) {
    for (const parameter of item.syntax?.parameters ?? []) collect(parameter.type);
    collect(item.syntax?.return?.type);
  }
  for (const uid of [...type.inheritance ?? [], ...type.implements ?? []]) collect(uid);
  if (related.size) lines.push('', '## Related types', '', [...related].sort().map(link).join(', '));
  return lines.join('\n') + '\n';
}

fs.rmSync(out, { recursive: true, force: true });
for (const entry of types) {
  const file = path.join(out, entry.type.url.replace('/reference/', '').replace(/\/$/, '.md'));
  if (fs.existsSync(file)) throw new Error(`Two types map to ${file}`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, typePage(entry));
}
const byName = (a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
const spaces = [...namespaces].sort(([a], [b]) => a < b ? -1 : 1);
for (const [name, list] of spaces) {
  const lines = ['---', `title: ${name}`, `description: ${JSON.stringify(`Public types in ${name}: ${list.length}.`)}`, 'editUrl: false', 'tableOfContents: false', 'prev: false', 'next: false', '---', ''];
  for (const type of list.sort(byName)) lines.push(`- [\`${type.name}\`](${type.url}) (${type.type.toLowerCase()})${type.summary ? `: ${firstSentence(plain(type.summary)).replace(/[\\*_\[\]<`]/g, match => match === '<' ? '&lt;' : `\\${match}`)}` : ''}`);
  fs.writeFileSync(path.join(out, slug(name), 'index.md'), lines.join('\n') + '\n');
}
const commit = git('rev-parse', 'HEAD');
const stamp = { version, commit, date: git('show', '-s', '--format=%cs', 'HEAD') };
fs.writeFileSync(path.join(root, 'engine.json'), JSON.stringify(stamp, null, 2) + '\n');
fs.writeFileSync(path.join(out, 'index.md'), ['---', 'title: API reference', 'description: Every public namespace of Smoke Engine, generated from the C# source.', 'editUrl: false', 'tableOfContents: false', 'prev: false', 'next: false', '---', '',
  `Generated from ${version ? `version ${version}` : 'the preview'} at commit [\`${commit.slice(0, 7)}\`](${engineRepo}/tree/${commit}) (${stamp.date}). Descriptions come from the XML comments in the source. A signature without a description has no comment yet.`, '',
  'The Vulkan renderer and the Windows and SDL window backends are left out. Games reach them through the interfaces in `Smoke.Graphics.Abstractions` and `Smoke.Platform`.', '',
  '| Namespace | Types |', '| --- | ---: |', ...spaces.map(([name, list]) => `| [\`${name}\`](/reference/${slug(name)}/) | ${list.length} |`)].join('\n') + '\n');
console.log(`${types.length} types in ${spaces.length} namespaces at ${commit.slice(0, 7)}`);
