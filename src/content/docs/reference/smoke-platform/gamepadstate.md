---
title: "GamepadState"
description: "Allocation-free gamepad state tracker with button edges, deadzoned radial sticks, trigger thresholds, connection tracking, and focus-loss reset."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/Gamepad.cs)

Allocation-free gamepad state tracker with button edges, deadzoned radial sticks, trigger thresholds, connection tracking, and focus-loss reset.

```csharp
public sealed class GamepadState
```

## Constructors

```csharp
public GamepadState()
```

## Fields

```csharp
public const int ButtonCount = 14
public const int AxisCount = 6
```

## Properties

```csharp
public bool IsConnected { get; }
public GamepadDeadzone Deadzone { get; set; }
public Vector2 LeftStick { get; }
public Vector2 RightStick { get; }
public float LeftTrigger { get; }
public float RightTrigger { get; }
```

## Methods

### EmitDiff(in GamepadRawSnapshot, in GamepadRawSnapshot, Action&lt;InputEvent>)

```csharp
public static void EmitDiff(in GamepadRawSnapshot previous, in GamepadRawSnapshot current, Action<InputEvent> dispatch)
```

Emits portable [`InputEvent`](/reference/smoke-platform/inputevent/) transitions between two raw snapshots without allocating.

### EndFrame()

```csharp
public void EndFrame()
```

Clears per-frame edge flags after the application consumes them.

### Clear()

```csharp
public void Clear()
```

Clears held buttons, edges, and axes (e.g., on focus loss) while preserving connection state.

Signatures without a description:

```csharp
public bool IsDown(GamepadButton button)
public bool WasPressed(GamepadButton button)
public bool WasReleased(GamepadButton button)
public float GetAxis(GamepadAxis axis)
public float GetRawAxis(GamepadAxis axis)
public void Process(in InputEvent input)
public void ApplySnapshot(in GamepadRawSnapshot snapshot)
```

## Related types

[`GamepadAxis`](/reference/smoke-platform/gamepadaxis/), [`GamepadButton`](/reference/smoke-platform/gamepadbutton/), [`GamepadDeadzone`](/reference/smoke-platform/gamepaddeadzone/), [`GamepadRawSnapshot`](/reference/smoke-platform/gamepadrawsnapshot/), [`InputEvent`](/reference/smoke-platform/inputevent/)
