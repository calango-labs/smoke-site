// Compiles every C# block of the guides against an engine checkout, then loads each
// game without a window, advances it for one second and runs the example tests.
// Usage: node scripts/check-snippets.mjs <engine-checkout> [page-name-filter]
//
// Each ```csharp block must stand alone, with its own using lines. Mark a block that
// shows only part of a type as ```csharp fragment and it is skipped.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
if (!process.argv[2]) throw new Error('Pass the path of an engine checkout.');
const engine = path.resolve(process.argv[2]);
const filter = process.argv[3] ?? '';
const docs = path.join(root, 'src/content/docs');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'smoke-snippets-'));
const games = [];
let blocks = 0, fragments = 0;

for (const file of fs.globSync('**/*.{md,mdx}', { cwd: docs })) {
  const name = file.replaceAll('\\', '/');
  if (name.startsWith('reference/') || !name.includes(filter)) continue;
  const text = fs.readFileSync(path.join(docs, file), 'utf8').replaceAll('\r\n', '\n');
  for (const match of text.matchAll(/^```csharp([^\n]*)\n([\s\S]*?)^```/gm)) {
    if (/\bfragment\b/.test(match[1])) { fragments++; continue; }
    blocks++;
    const line = text.slice(0, match.index).split('\n').length + 1;
    const space = `Snippet${blocks}_${path.parse(name).name.replace(/\W/g, '_')}`;
    const lines = match[2].split('\n');
    let start = 0;
    while (start < lines.length && /^\s*(using [^(]*;.*)?$/.test(lines[start])) start++;
    let types = start;
    while (types < lines.length && !/^(\[|\/\/\/|(public|internal|sealed|static|abstract|file|partial|readonly|ref|record|class|struct|enum|interface)\b.*\b(class|struct|enum|interface|record)\b|(class|struct|enum|interface|record)\b)/.test(lines[types])) types++;
    const statements = lines.slice(start, types).filter(entry => !entry.startsWith('namespace '));
    const at = number => `#line ${line + number} "${name}"`;
    const source = [at(0), ...lines.slice(0, start), `namespace ${space};`];
    if (statements.some(entry => entry.trim()))
      source.push('static class Entry {', 'static async System.Threading.Tasks.Task Main(string[] args) {', at(start), ...statements, 'await System.Threading.Tasks.Task.CompletedTask;', '}', '}');
    source.push(at(types), ...lines.slice(types));
    fs.writeFileSync(path.join(work, `${space}.cs`), source.join('\n'));
    for (const game of match[2].matchAll(/^(?!.*abstract).*\bclass (\w+)\s*:\s*Game\b/gm)) games.push({ type: `${space}.${game[1]}`, name: `${name}:${line} ${game[1]}` });
  }
}

fs.copyFileSync(path.join(engine, 'NuGet.Config'), path.join(work, 'NuGet.Config'));
fs.writeFileSync(path.join(work, 'Snippets.csproj'), `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net11.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <LangVersion>latest</LangVersion>
    <StartupObject>RunSnippets</StartupObject>
    <NoWarn>CS7022;CS1998;CS0649;CS0169;CS0414</NoWarn>
  </PropertyGroup>
  <ItemGroup>
    <ProjectReference Include="${path.join(engine, 'src/Smoke.Testing/Smoke.Testing.csproj')}" />
    <PackageReference Include="xunit.v3.assert" Version="4.0.4" />
    <PackageReference Include="xunit.v3.extensibility.core" Version="4.0.4" />
  </ItemGroup>
</Project>`);
fs.writeFileSync(path.join(work, 'RunSnippets.cs'), `using Smoke;
using Smoke.Testing;
static class RunSnippets
{
    static int failures;
    static async Task<int> Main()
    {
${games.map(game => `        await Check<${game.type}>("${game.name}");`).join('\n')}
        await RunTests();
        return failures == 0 ? 0 : 1;
    }
    static async Task RunTests()
    {
        foreach (var type in typeof(RunSnippets).Assembly.GetTypes())
        foreach (var method in type.GetMethods())
        {
            if (!method.IsDefined(typeof(Xunit.FactAttribute), true)) continue;
            var rows = method.GetCustomAttributes(typeof(Xunit.InlineDataAttribute), false).Cast<Xunit.InlineDataAttribute>().Select(row => row.Data).DefaultIfEmpty([]);
            foreach (var row in rows)
            {
                string name = $"{type.FullName}.{method.Name}({string.Join(", ", row)})";
                try
                {
                    if (method.Invoke(Activator.CreateInstance(type), row) is Task task) await task;
                    Console.WriteLine($"passed {name}");
                }
                catch (Exception error)
                {
                    failures++;
                    Console.WriteLine($"FAILED {name}: {error}");
                }
            }
        }
    }
    static async Task Check<T>(string name) where T : Game, new()
    {
        try
        {
            await using var session = await GameTestSession<T>.CreateAsync(() => new T());
            session.AdvanceBy(1);
            Console.WriteLine($"ran {name}");
        }
        catch (Exception error)
        {
            failures++;
            Console.WriteLine($"FAILED {name}: {error}");
        }
    }
}`);
const result = spawnSync('dotnet', ['run', '--project', work, '-c', 'Release', '-v', 'q'], { cwd: work, encoding: 'utf8' });
const output = [...new Set((result.stdout + result.stderr).split('\n').map(entry => entry.replace(/ \[[^\]]*Snippets\.csproj\]/, '')))].join('\n').trim();
console.log(output);
console.log(`${blocks} blocks, ${games.length} games, ${fragments} fragments skipped: ${result.status === 0 ? 'passed' : 'failed'}`);
fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
process.exit(result.status === 0 ? 0 : 1);
