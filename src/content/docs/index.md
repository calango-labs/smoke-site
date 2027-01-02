---
title: Build 3D games in C# with an AI agent
description: Smoke is a modular C# 3D engine without an editor. You and your coding agent write the scene, the controls and the rules, then test them without a window.
template: splash
hero:
  tagline: Smoke is a modular 3D engine without an editor. You and your coding agent write the scene, the controls and the rules in C#, then test them without opening a window.
  actions:
    - text: Create a game
      link: start/create-a-game/
      icon: right-arrow
    - text: Set up your agent
      link: start/ai-agents/
      variant: minimal
---

## Explore Smoke 0.2.0

- **[Game Framework](/guides/framework/)** — Build a pickup in a 3D scene and test it without a window.
- **[Subsystem examples](/guides/subsystems/)** — Drop a ball in a physics world or give a guard a timed patrol.
- **[Create a project](/start/create-a-game/)** — Run `smoke new` to generate a game and its first test.

## A whole game in one file

Move the cube with WASD and collect the gold sphere.

```csharp
using Smoke;
using Smoke.Hosting;

await Game.RunAsync<Flight>();

sealed class Flight : Game
{
    private Entity _player;
    private Entity _goal;
    public Entity Goal => _goal;

    protected override void Load()
    {
        _player = Scene.Add(Primitives.Cube(), color: new(0, .85f, 1));
        _goal = Scene.Add(Primitives.Sphere(0.5f), new(0, 0, -10), new(1, .65f, 0));
        Camera.Follow(_player);
    }

    protected override void Update(float deltaTime)
    {
        _player.Position += Movement * (8 * deltaTime);
        if ((_goal.Position - _player.Position).Length() < 1)
            _goal.Visible = false;
    }
}
```

![Beacon Run, a sample game: a small ship flies over water toward a gold beacon](../../assets/beacon-run.png)

Beacon Run, one of the [samples](/start/samples/), builds this scene from primitives in about 125 lines.

## Your agent can check its own work

A test drives the real game with simulated input and time. It needs no GPU and no display.

```csharp fragment
await using var session = await GameTestSession<Flight>.CreateAsync(() => new Flight());
session.SetMovement(-Vector3.UnitZ);
session.RunUntil("sphere collected", game => !game.Goal.Visible, 1 / 60d, maxFrames: 180);
```

[Learn how to test a game](/guides/testing/)

## Documentation that agents can read

Every page is also available as Markdown. [`llms.txt`](/llms.txt) indexes all of it, and the [API reference](/reference/) is generated from the engine source.

## Before you start

- These guides use [Calango.Smoke 0.2.0](https://www.nuget.org/packages/Calango.Smoke/0.2.0).
- Games run on Windows with Vulkan 1.3. A macOS backend exists. Game logic also builds and tests on Linux.
- It targets 3D games only. The [limits](/engine/limits/) page lists what is missing.
- It is open source under the MIT license.
