---
title: "LocomotionPlayback"
description: "Stride-matched playback of a looping locomotion clip with turn-limited facing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocomotionPlayback.cs)

Stride-matched playback of a looping locomotion clip with turn-limited facing.

```csharp
public static class LocomotionPlayback
```

While moving, the clip advances by `speed / strideLength * duration` per step, so its playback rate is proportional to the smoothed ground speed and the feet cover the distance the character moves. The facing turns along the shorter arc toward the step's displacement by at most [`LocomotionSettings.MaxTurn`](/reference/smoke-animation/locomotionsettings/). A step without displacement keeps the facing. Once the smoothed speed falls to the stop speed, the clip settles forward to the next neutral pose by at most [`LocomotionSettings.SettleStep`](/reference/smoke-animation/locomotionsettings/) per step and then holds it. The evaluation is deterministic and allocates nothing.

## Methods

### Step(ref LocomotionState, in LocomotionSettings, Vector2)

```csharp
public static bool Step(ref LocomotionState state, in LocomotionSettings settings, Vector2 displacement)
```

Advances one step for a ground-plane displacement, X to the right and Y forward along +Z.

- Returns: `true` while the clip walks; `false` while it settles or holds.

### NextNeutralTime(float, in LocomotionSettings)

```csharp
public static float NextNeutralTime(float time, in LocomotionSettings settings)
```

The first neutral clip time at or after `time`, unwrapped, so it may pass the duration.

### TurnToward(float, float, float)

```csharp
public static float TurnToward(float yaw, float target, float maxTurn)
```

Rotates `yaw` toward `target` along the shorter arc by at most `maxTurn`.

- Returns: An angle in (-π, π\].

### WrapAngle(float)

```csharp
public static float WrapAngle(float angle)
```

Wraps an angle into (-π, π\].

## Related types

[`LocomotionSettings`](/reference/smoke-animation/locomotionsettings/), [`LocomotionState`](/reference/smoke-animation/locomotionstate/)
