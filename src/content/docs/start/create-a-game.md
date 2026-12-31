---
title: Create a game
description: Set up a .NET project that references Smoke and run a first 3D scene.
---

A Smoke game is a normal .NET console project with one class that derives from [`Game`](/reference/smoke/game/). There is no editor and no project file besides the C# project.

## What you need

- The .NET 11 SDK. The engine requires 11.0.100 or newer.
- Git, to get the engine source. Smoke is not published on NuGet yet.
- Windows with a Vulkan 1.3 driver to open a window. The engine also has a macOS backend, which needs SDL3 and a Vulkan loader with MoltenVK.

Building and testing game logic needs no GPU and also works on Linux.

## Create the project

Run these commands in an empty folder. They place the engine next to your game.

```sh
git clone https://github.com/calango-labs/smoke-engine.git
dotnet new console -n Flight -f net11.0
dotnet add Flight/Flight.csproj reference smoke-engine/src/Smoke/Smoke.csproj
```

Record which engine commit your game uses. The API changes often, so a newer commit can require changes in your code.

```sh
git -C smoke-engine rev-parse HEAD
```

## Write the game

Replace `Flight/Program.cs` with this code. Move the cube with **WASD** and touch the gold sphere to collect it.

```csharp
using Smoke;
using Smoke.Hosting;

await Game.RunAsync<Flight>();

sealed class Flight : Game
{
    private Entity _player;
    private Entity _goal;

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

## Run it

```sh
dotnet run --project Flight -c Release
```

Press **Escape** to close the window. **R** calls `Restart`, which this game does not override yet.

## What the code does

- `Game.RunAsync<Flight>()` creates the game, opens the window and returns when the window closes. Call it from the main thread.
- `Load` runs once. It is the only place where you can add entities to `Scene`.
- `Update` runs at a fixed rate of 60 steps per second. `deltaTime` is the length of one step in seconds.
- `Movement` is the direction held on the keyboard. **W** points to negative Z, and **Q** and **E** move down and up.

## Common mistakes

- Adding entities in `Update` throws `InvalidOperationException`, because the scene is sealed after `Load`. Add every entity you need in `Load` and toggle `Visible`.
- Mixing up the vertical axis. Y points up, and the default camera looks toward negative Z.
- Installing the package called `Smoke` from NuGet. It is an unrelated project.

## Next steps

- [Work with an AI agent](/start/ai-agents/) shows how to give your agent this documentation.
- [Control the game loop](/guides/game-loop/) explains each method you can override.
- [Test a game without a window](/guides/testing/) lets you or your agent check rules automatically.
