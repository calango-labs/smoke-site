---
title: Work with an AI agent
description: Give a coding agent the engine documentation, project rules and a way to check its own work.
---

Smoke games are plain C#, so a coding agent can write, run and test them without an editor. Agents still guess API names when they lack a source. Give them this documentation and a test to run.

## Documentation for agents

| Address | Content |
| --- | --- |
| [`llms.txt`](/llms.txt) | An index of every guide and API namespace, with one line for each. |
| [`llms-full.txt`](/llms-full.txt) | Every guide in one file, without the API reference. |
| Any page address with `.md` in place of the final slash | The same page as Markdown. |

The documentation describes one engine commit, shown on the [API reference](/reference/) page. If your game uses another commit, the engine source on disk is the authority.

## Add rules to your game

Save this file as `AGENTS.md` in the root of your game. Adjust the paths and the documentation address to your setup.

```markdown
# Rules for this game

This is a 3D game in C# built with Smoke Engine. The game uses Calango.Smoke 0.2.0.

## Before you write code
- Read the engine documentation index at SMOKE_DOCS_URL/llms.txt and open the guide for the task.
- Confirm each engine type and method in the matching API reference or engine source before you use it. Never invent a member.
- Do not edit the engine. If something is missing, say so.

## Rules the compiler does not catch
- Add entities only in Load. The scene is sealed afterwards. Use Visible to show and hide.
- By default, Update runs 60 times per simulated second and can run zero or several times per frame.
- Change game state in Update. Draw only submits rendering.
- Units are metres, seconds and radians. Y is up and forward is -Z.
- Dispose what you create, such as PhysicsWorld, in Unload.

## Check your work
- Build with: dotnet build -c Release
- Cover each new rule with a headless test that uses GameTestSession, then run: dotnet test -c Release
- Report what you ran and what you could not check, such as the look of a scene.
```

If your agent reads `CLAUDE.md` or another file name, make that file point to `AGENTS.md` so that the rules stay in one place.

## Ask for one checkable step

Describe the result and how the agent can prove it. For example:

> Add a second beacon that appears after the first one is collected. Prove it with a headless test that flies to both beacons and checks the score.

The agent can run that test in a terminal. For anything visual, start the game yourself and describe what you see, because a headless test never draws.

## Common mistakes

- Pasting only the first page of the documentation. Point the agent to `llms.txt` so that it can choose the right guide.
- Letting the agent copy patterns from another engine. Smoke has no scene files, no component attributes and no inspector.
- Accepting code that only compiles. Many rules, such as sealing the scene, fail when the game runs.
