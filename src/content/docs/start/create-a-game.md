---
title: Create a game
description: Set up a .NET project that references Smoke and run a first 3D scene.
---

A Smoke game is a normal .NET console project with one class that derives from [`Game`](/reference/smoke/game/). There is no editor and no project file besides the C# project.

## What you need

- The .NET 11 SDK. The engine requires 11.0.100 or newer.
- Windows with a Vulkan 1.3 driver to open a window. The engine also has a macOS backend, which needs SDL3 and a Vulkan loader with MoltenVK.

Building and testing game logic needs no GPU and also works on Linux.

## Generate a game and a test

With Smoke 0.2.0, the CLI creates a moving cube and a headless movement test. Run these commands in a folder where you want to create `MyGame`.

```sh
dotnet tool install --global Calango.Smoke.Cli --version 0.2.0
smoke new MyGame
cd MyGame
dotnet test
dotnet run --project src/MyGame
```

Edit `src/MyGame/Program.cs` to change the game. Use `smoke new MyGame --empty` for an empty update loop and a startup test. Add `--no-test` to skip the test project.

## Create the Flight example manually

Run these commands in an empty folder.

```sh
dotnet new console -n Flight -f net11.0
dotnet add Flight/Flight.csproj package Calango.Smoke --version 0.2.0
```

To build from source instead, clone the matching tag and use a project reference in place of the package.

```sh
git clone --branch v0.2.0 --depth 1 https://github.com/calango-labs/smoke-engine.git
dotnet add Flight/Flight.csproj reference smoke-engine/src/Smoke/Smoke.csproj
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
- `Update` runs at a default rate of 60 steps per second. `deltaTime` is the length of one step in seconds.
- `Movement` is the direction held on the keyboard. **W** points to negative Z, and **Q** and **E** move down and up.

## Common mistakes

- Adding entities in `Update` throws `InvalidOperationException`, because the scene is sealed after `Load`. Add every entity you need in `Load` and toggle `Visible`.
- Mixing up the vertical axis. Y points up, and the default camera looks toward negative Z.
- Installing the package called `Smoke` from NuGet. It is an unrelated project.

## Next steps

- [Work with an AI agent](/start/ai-agents/) shows how to give your agent this documentation.
- [Control the game loop](/guides/game-loop/) explains each method you can override.
- [Test a game without a window](/guides/testing/) lets you or your agent check rules automatically.
