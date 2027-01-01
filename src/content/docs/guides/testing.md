---
title: Test a game without a window
description: Drive a real game with simulated input and time, and assert its state in an xunit test.
---

[`GameTestSession`](/reference/smoke-testing/gametestsession-1/) runs your actual `Game` class without a window, GPU, audio device or waiting. It is the main way for an agent to prove that a rule works.

## Create the test project

Run this next to the game from [Create a game](/start/create-a-game/). Make the classes you test `public`, or give the test project access with `InternalsVisibleTo`.

```sh
dotnet new xunit -n Flight.Tests -f net11.0
dotnet add Flight.Tests/Flight.Tests.csproj reference Flight/Flight.csproj
dotnet add Flight.Tests/Flight.Tests.csproj package Calango.Smoke.Testing --version 0.1.0
dotnet test Flight.Tests -c Release
```

If the game references the engine source, replace the package command with `dotnet add Flight.Tests/Flight.Tests.csproj reference smoke-engine/src/Smoke.Testing/Smoke.Testing.csproj`.

## Example

```csharp
using Smoke;
using Smoke.Hosting;
using Smoke.Platform;
using Smoke.Testing;
using System.Numerics;
using Xunit;

public class CollectorTests
{
    [Fact]
    public async Task CollectsTheCoinAndCanRestart()
    {
        await using var session = await GameTestSession<Collector>.CreateAsync(() => new Collector());

        session.SetMovement(-Vector3.UnitZ);
        session.RunUntil("coin collected", game => game.Score == 1, frameDeltaSeconds: 1 / 60d, maxFrames: 180);
        Assert.False(session.Game.Coin.Visible);

        session.PressKey(KeyCode.R);
        Assert.Equal(0, session.Game.Score);
        Assert.True(session.Game.Coin.Visible);
    }
}

public sealed class Collector : Game
{
    public Entity Player, Coin;
    public int Score { get; private set; }

    protected override void Load()
    {
        Player = Scene.Add(Primitives.Cube());
        Coin = Scene.Add(Primitives.Sphere(.3f), new(0, 0, -8));
    }

    protected override void Restart()
    {
        Player.Position = Vector3.Zero;
        Coin.Visible = true;
        Score = 0;
    }

    protected override void Update(float deltaTime)
    {
        Player.Position += Movement * (5 * deltaTime);
        if (!Coin.Visible || Vector3.Distance(Player.Position, Coin.Position) > 1) return;
        Coin.Visible = false;
        Score++;
    }
}
```

## Advance time

| Call | Effect |
| --- | --- |
| `AdvanceBy(2)` | Simulates two seconds in small frames and never discards time |
| `StepFrame(1 / 30d)` | Runs one frame of that length |
| `StepFrames(10, 1 / 60d)` | Runs a number of equal frames |
| `RunUntil(name, condition, ...)` | Runs until the condition holds and throws when the limit is reached |

Prefer `RunUntil` over a guessed duration. Its error contains the condition name, frame and step.

A single frame longer than the clock limit discards time, as in the real game. Read `DiscardedSeconds` in the [`SimulationAdvanceResult`](/reference/smoke-testing/simulationadvanceresult/) when a result surprises you.

## Send input

- `SetMovement` sets the `Movement` value until you call `ClearMovement` or `Restart`.
- `KeyDown`, `KeyUp` and `PressKey` go through `HandleInput`, including the default **R** and **Escape** shortcuts.
- `GamepadButtonDown`, `SetGamepadAxis` and `InjectInput` cover other devices.
- `SetWindowFocus(false)` tests what happens when the player switches to another program.

## Check rules at several frame rates

A rule that depends on the frame rate is a common defect. Run the same scenario with different frames.

```csharp
using Smoke;
using Smoke.Testing;
using Xunit;

public class FrameRateTests
{
    [Theory]
    [InlineData(30)]
    [InlineData(60)]
    [InlineData(144)]
    public async Task TravelsTheSameDistance(int framesPerSecond)
    {
        await using var session = await GameTestSession<Walker>.CreateAsync(() => new Walker());
        session.AdvanceBy(3, frameDeltaSeconds: 1d / framesPerSecond);
        Assert.InRange(session.Game.Distance, 5.9f, 6.1f);
    }
}

public sealed class Walker : Game
{
    public float Distance { get; private set; }
    protected override void Update(float deltaTime) => Distance += 2 * deltaTime;
}
```

## Common mistakes

- Expecting `Draw`, `ConfigureRenderer` or visual output. A session never calls them. Keep the state behind your HUD in fields that a test can read.
- Using random values without a seed. Pass a seed into your game so that a failure repeats.
- Forgetting `await using`. The session owns the game and calls `Unload` when it is disposed.
- Referencing `Smoke.Testing` from the game itself. Keep it in the test project.

## Install the command line tools

Run these commands in the game repository. Skip the first command if the repository already has a tool manifest.

```sh
dotnet new tool-manifest
dotnet tool install Calango.Smoke.Cli --version 0.1.0
dotnet smoke --help
```

The CLI checks worlds, compares captures and works with shaders. See the [command reference](https://github.com/calango-labs/smoke-engine/blob/v0.1.0/src/Smoke.Cli/README.md).

## Go further

- [Record and replay a simulation](https://github.com/calango-labs/smoke-engine/blob/v0.1.0/docs/simulation-replay.md) finds the first step where two runs differ.
- [Validate a 3D world](https://github.com/calango-labs/smoke-engine/blob/v0.1.0/docs/world-validation.md) checks a GLB world for collisions, reachability and missing ground.
