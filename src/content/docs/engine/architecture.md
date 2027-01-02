---
title: Understand the architecture
description: See how the engine is divided, what happens in one frame and why it was built this way.
---

This page explains the engine to people who want to read or change it. You do not need it to make a game.

## Layers

```text
Your game
  Smoke                        Game, window options, the entry point
    Smoke.GameFramework        Scenes, camera, UI, input helpers, gameplay systems
      Smoke.Physics            Rigid bodies, characters, vehicles (Bepu)
      Smoke.Navigation         Navigation meshes and routes (DotRecast)
      Smoke.Graphics.Abstractions   What a renderer can do, without Vulkan
    Smoke.Runtime              Connects the window, renderer and game
      Smoke.Graphics.Vulkan    The renderer
      Smoke.Platform.Windows, Smoke.Platform.Sdl   Windows and macOS windows
      Smoke.Assets, Smoke.Animation, Smoke.Audio
  Smoke.Core, Smoke.Mathematics, Smoke.Extensions   Shared foundations
```

References point down only, and tests in the engine enforce the main boundaries. `Smoke.GameFramework` knows nothing about Vulkan or windows, which is why a game can run in a test on a machine without a GPU.

The NuGet package also includes [Smoke.Networking](/reference/smoke-networking/) for multiplayer. When you build from source, reference `src/Smoke.Networking/Smoke.Networking.csproj` separately.

## One frame

1. The window delivers input events. `HandleInput` sees each one.
2. The clock adds the elapsed time and decides how many fixed steps are due.
3. `Update` runs once per step.
4. `OnUpdate` and `OnLateUpdate` run once.
5. The scene sends only the entities that changed to the renderer.
6. The engine submits the interpolated view from `GetViewCamera()` and calls `Draw`.
7. The renderer draws and presents the image.

The window, the simulation and the renderer share one thread. `Load` is the exception. It runs on a worker thread so that the window can show progress.

## Decisions and reasons

- **Code instead of an editor.** An AI agent can read, change and test C#. It cannot operate a graphical editor reliably.
- **Fixed steps.** The same input produces the same number of steps at any frame rate, so tests and replays are repeatable.
- **A scene that is sealed after loading.** The renderer can group objects by mesh once and update positions without allocating memory.
- **Pay for what you use.** An optional system allocates memory and does work only when a game creates it. Native AOT removes the code of unused types. The engine measures this in its continuous integration.
- **Native AOT from the start.** The engine avoids reflection, so a game can ship as one native executable.

## Where to look in the source

| Question | Start at |
| --- | --- |
| How does a game start? | `src/Smoke/Game.cs` and `src/Smoke/GameWindow.cs` |
| How are entities drawn? | `src/Smoke.GameFramework/Hosting/GameScene.cs` |
| How does the main loop work? | `src/Smoke.Runtime/SmokeRuntime.cs` |
| How do optional features stay optional? | [`docs/architecture/modularity.md`](https://github.com/calango-labs/smoke-engine/blob/v0.2.0/docs/architecture/modularity.md) |
| How is the engine tested? | [`docs/verification.md`](https://github.com/calango-labs/smoke-engine/blob/v0.2.0/docs/verification.md) |

To contribute, read [`AGENTS.md`](https://github.com/calango-labs/smoke-engine/blob/v0.2.0/AGENTS.md) in the engine repository. It applies to people as well.
