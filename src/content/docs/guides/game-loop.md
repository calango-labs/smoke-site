---
title: Control the game loop
description: Know which Game method to override, when each one runs and on which thread.
---

[`Game`](/reference/smoke/game/) is the base class of every Smoke game. You override the methods you need, and [`GameOptions`](/reference/smoke/gameoptions/) configures the window before it opens.

## Example

This game counts down from ten seconds and shows the remaining time in the window title.

```csharp
using Smoke;
using Smoke.Hosting;

await Game.RunAsync<Countdown>(options =>
{
    options.Window.Title = "Countdown";
    options.Window.Width = 1280;
    options.Window.Height = 720;
});

sealed class Countdown : Game
{
    private Entity _bomb;
    private float _remaining;
    private int _shown;

    protected override void Load()
    {
        _bomb = Scene.Add(Primitives.Sphere(0.5f), color: new(.9f, .1f, .1f));
        Camera.Follow(_bomb);
        Restart();
    }

    protected override void Restart()
    {
        _remaining = 10;
        _shown = -1;
        _bomb.Visible = true;
    }

    protected override void Update(float deltaTime)
    {
        _remaining = MathF.Max(0, _remaining - deltaTime);
        _bomb.Visible = _remaining > 0;

        int seconds = (int)MathF.Ceiling(_remaining);
        if (seconds == _shown) return;
        _shown = seconds;
        Window.Title = seconds > 0 ? $"Countdown: {seconds}" : "Countdown: done. Press R to restart";
    }
}
```

## Order of calls

| Method | When it runs | Use it to |
| --- | --- | --- |
| `Load` or `LoadAsync` | Once, before the first step, on a worker thread | Create entities, worlds and data |
| `ConfigureRenderer` | Once, on the renderer thread, after loading | Set light, sky and post-processing |
| `HandleInput` | Once per window event | React to a key press or a click |
| `Update` | Zero or more times per frame | Advance the game rules |
| `OnUpdate` | Once per frame, after all steps | Do work that must continue while paused |
| `OnLateUpdate` | Once per frame, after `OnUpdate` | Compute a camera from the final state |
| `Draw` | Once per rendered frame, on the renderer thread | Submit overlays or a custom camera |
| `Restart` | When the player presses **R** | Return to the initial state |
| `Unload` or `UnloadAsync` | Once, when the game ends or loading fails | Release resources |

If you override `LoadAsync`, the engine does not call `Load` unless your method calls it. The same applies to `UnloadAsync` and `Unload`.

## Fixed steps

- One step is 1/60 of a second. A 144 Hz display has frames without a step. A slow frame runs several steps.
- A frame runs at most five steps. Time beyond that is discarded, so the game slows down after a long stall instead of jumping ahead.
- Nothing blends two steps for you. The scene draws the positions of the last step. [`FrameStepContext`](/reference/smoke-hosting/framestepcontext/) provides `InterpolationAlphaF` in `OnLateUpdate` if you want to blend a custom camera.
- The simulation pauses while the window is minimized.

## Events between systems

`Events` is a [`GameEventBus`](/reference/smoke-hosting/gameeventbus/). Publish an event in `Update` and read it in `OnLateUpdate` of the same frame. The host clears all events at the end of the frame.

## Window

- Set the initial title, size, `Resizable` and `VSync` in the options. Later changes to the options object have no effect.
- `Window` is not available in the constructor of your game. Use it from `Load` onwards.
- After loading, change the window only from its own thread. `Update`, `Draw` and `HandleInput` already run there.
- `Window.Close()` ends the game.

## Common mistakes

- Multiplying by a frame time you measured yourself. Use the `deltaTime` argument.
- Expecting `Restart` after `Load`. Call it from `Load` when both share the setup, as the example does.
- Calling the renderer in `Load`. The renderer belongs to another thread. Use `ConfigureRenderer`.
- Assuming every field is set in `Unload`. It also runs after a failed load, so use `_world?.Dispose()`.
- Building a new title string in every step. That allocates memory 60 times per second.

## Check it

```csharp
using Smoke;
using Smoke.Testing;
using Xunit;

public class CountdownTests
{
    [Fact]
    public async Task ReachesZeroAfterTenSeconds()
    {
        await using var session = await GameTestSession<Timer>.CreateAsync(() => new Timer());
        session.AdvanceBy(5);
        Assert.InRange(session.Game.Remaining, 4.9f, 5.1f);
        session.AdvanceBy(6);
        Assert.Equal(0, session.Game.Remaining);
    }
}

public sealed class Timer : Game
{
    public float Remaining { get; private set; } = 10;
    protected override void Update(float deltaTime) => Remaining = MathF.Max(0, Remaining - deltaTime);
}
```

## Limits

- `Game.RunAsync` runs one `Game`. It has no public option to add other [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/) objects or to change the step length. Create your own systems as fields and call them from `Update`.
- `Game.RunAsync` supports Windows and macOS. On other systems it throws `PlatformNotSupportedException`.
