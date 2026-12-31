---
title: Read input
description: Move with the keyboard, map keys, mouse buttons and gamepad controls to actions, and react to each press exactly once.
---

[`Game`](/reference/smoke/game/) gives you keyboard movement in `Movement` and every window event in `HandleInput`. For anything else, feed those events to an [`InputActionMap<TAction>`](/reference/smoke-platform/inputactionmap-1/) from `Smoke.Platform`, or to a [`KeyboardState`](/reference/smoke-platform/keyboardstate/) or [`GamepadState`](/reference/smoke-platform/gamepadstate/).

## Example

The cube moves with WASD or the left stick. Space, the A button or the left mouse button makes it hop.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Hosting;
using Smoke.Platform;

await Game.RunAsync<Hopper>();

enum Control { Jump }

sealed class Hopper : Game
{
    private readonly InputActionMap<Control> _controls = new();
    private Entity _player;
    private float _height, _rise;

    protected override void Load()
    {
        _controls.BindDefaults(Control.Jump,
            InputBinding.FromKey(KeyCode.Space),
            InputBinding.FromGamepadButton(GamepadButton.A),
            InputBinding.FromMouseButton(MouseButton.Left));
        _player = Scene.Add(Primitives.Cube(), color: new(0, .85f, 1));
        Camera.Follow(_player);
    }

    protected override bool HandleInput(in InputEvent input)
    {
        _controls.Process(in input);
        return false; // Keep R to restart and Escape to close.
    }

    protected override void Update(float deltaTime)
    {
        var stick = _controls.Gamepad.LeftStick; // +Y is up on the stick.
        var move = Movement + new Vector3(stick.X, 0, -stick.Y);
        if (move.LengthSquared() > 1)
            move = Vector3.Normalize(move);

        if (_controls.WasPressed(Control.Jump) && _height == 0)
            _rise = 5;
        _rise -= 15 * deltaTime;
        _height = MathF.Max(0, _height + _rise * deltaTime);

        var position = _player.Position + move * (6 * deltaTime);
        _player.Position = position with { Y = _height };
        _controls.EndStep(); // Consume presses and releases.
    }

    protected override void Restart()
    {
        _height = _rise = 0;
        _player.Position = default;
    }
}
```

## Movement

`Movement` comes from the keyboard only. A gamepad never changes it, so add the stick yourself as the example does.

| Component | Positive key | Negative key |
| --- | --- | --- |
| X | D | A |
| Y | E | Q |
| Z | S | W |

W therefore points to -Z. The length is at most 1, so diagonals are not faster. The mapping is fixed, and arrow keys do not affect it. Multiply by a speed in metres per second and by `deltaTime`.

## Window events

- `HandleInput` receives one [`InputEvent`](/reference/smoke-platform/inputevent/) per key, mouse, focus or gamepad change, plus `Text` events for typed characters on Windows. It runs on the window thread, also while the game is paused. Events that arrive during loading are dropped.
- Return `true` to consume the event. This only stops the default shortcuts: R calls `Restart`, and Escape closes the window.
- Returning `true` does not remove a key from `Movement`, which the runtime tracks separately.
- Both shortcuts ignore key repeat. To use R or Escape for something else, return `true` for that key.
- `input.Key` is valid for `InputEventKind.Key` only. Check `Kind` first, then `IsDown` and `IsRepeat`.

## Held keys and presses

`IsDown` reports a held control. `WasPressed` and `WasReleased` report edges, which stay set until you clear them. `Update` can run zero or several times per rendered frame, so clear edges at the end of `Update`: `EndStep` on an action map, `EndFrame` on a `KeyboardState` or `GamepadState`. A tap between two steps then reaches the next step once. The engine never clears objects that you own.

`EndFrame(int stepsRun)` on the action map is for a host that drives its own loop. A `Game` does not need it.

An action can have several bindings. `ReadAxis(positive, negative)` returns -1 to 1, and `ReadVector2` clamps two axes to the unit circle. Gamepad sticks use +X right and +Y up, and triggers range from 0 to 1. The default radial stick deadzone is 0.15 and the trigger threshold is 0.12.

## Mouse

- `MousePosition` events carry `X` and `Y` in drawable pixels from the top left. Compare them with `Window.FramebufferWidth` and `Window.FramebufferHeight`, not `Window.Width`.
- When the pointer leaves the window, both coordinates are `float.MinValue`.
- `MouseButton` events use `Code` 0 for left, 1 for right and 2 for middle. `IsDown` tells press from release.
- `MouseWheel` events carry notches in `Y` (and `X` for horizontal scrolling).
- An action map tracks mouse buttons (`IsMouseButtonDown`, `WasMouseButtonPressed`) but does not store the pointer position. Keep it from the events.

## Focus loss

When the window loses focus, the runtime releases the keys behind `Movement`. Your action map or state does the same only if you pass it the `Focus` event, so forward every event without filtering by kind. Held controls are cleared without a release edge. A gamepad control held through the focus change is not reported again until its value changes.

## Common mistakes

- Assuming the left stick drives `Movement`. It does not. Read `GamepadState.LeftStick`.
- Using `Movement.Z` as forward with a positive sign. W gives -Z.
- Acting on `WasPressed` without `EndStep` or `EndFrame`. The action then repeats every step.
- Clearing edges in `Draw` or `HandleInput`. Clear them in `Update`, after you read them.
- Returning `true` from `HandleInput` to stop the player. `Movement` still changes, so ignore it in `Update` instead.
- Comparing mouse coordinates with `Window.Width`. They differ on a high density display under macOS.

## Check it

[`GameTestSession<TGame>`](/reference/smoke-testing/gametestsession-1/) sends events through the same path as the window. `PressKey` presses and releases, `KeyDown` holds, and `SetWindowFocus(false)` simulates focus loss.

```csharp
using Smoke;
using Smoke.Platform;
using Smoke.Testing;
using Xunit;

public sealed class Counter : Game
{
    private readonly KeyboardState _keys = new();
    public int Shots { get; private set; }
    public float Distance { get; private set; }

    protected override bool HandleInput(in InputEvent input)
    {
        _keys.Process(in input);
        return false;
    }

    protected override void Update(float deltaTime)
    {
        if (_keys.WasPressed(KeyCode.F)) Shots++;
        Distance -= Movement.Z * deltaTime;
        _keys.EndFrame();
    }
}

public sealed class CounterTests
{
    [Fact]
    public async Task OnePressCountsOnceAndFocusLossStops()
    {
        await using var session = await GameTestSession<Counter>.CreateAsync(() => new Counter());
        session.PressKey(KeyCode.F);
        session.KeyDown(KeyCode.W);
        session.AdvanceBy(1);
        Assert.Equal(1, session.Game.Shots);
        Assert.Equal(1f, session.Game.Distance, 3);

        session.SetWindowFocus(false);
        session.AdvanceBy(1);
        Assert.Equal(1f, session.Game.Distance, 3);
    }
}
```

For a gamepad, use `GamepadConnect`, `PressGamepadButton` and `SetGamepadAxis`.

## Limits

- `Game` offers no cursor lock, so it receives no `MouseDelta` events. `ApplicationWindow` also has no vibration method.
- The runtime reports one gamepad.
- On macOS the runtime sends no `Text` events.
- On Windows, key codes follow the keyboard layout. On macOS, they follow the physical key position.
