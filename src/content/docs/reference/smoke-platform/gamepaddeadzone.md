---
title: "GamepadDeadzone"
description: "Radial stick deadzone, trigger threshold, and outer saturation settings for GamepadState."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/Gamepad.cs)

Radial stick deadzone, trigger threshold, and outer saturation settings for [`GamepadState`](/reference/smoke-platform/gamepadstate/).

```csharp
public readonly struct GamepadDeadzone : IEquatable<GamepadDeadzone>
```

## Constructors

### GamepadDeadzone(float, float, float, float)

```csharp
public GamepadDeadzone(float LeftStickDeadzone = 0.15, float RightStickDeadzone = 0.15, float TriggerThreshold = 0.12, float OuterSaturation = 1)
```

Radial stick deadzone, trigger threshold, and outer saturation settings for [`GamepadState`](/reference/smoke-platform/gamepadstate/).

## Fields

```csharp
public const float DefaultStickDeadzone = 0.15
public const float DefaultTriggerThreshold = 0.12
public const float DefaultOuterSaturation = 1
```

## Properties

```csharp
public float LeftStickDeadzone { get; init; }
public float RightStickDeadzone { get; init; }
public float TriggerThreshold { get; init; }
public float OuterSaturation { get; init; }
public static GamepadDeadzone Default { get; }
```

## Methods

### ApplyRadial(Vector2, float, float)

```csharp
public static Vector2 ApplyRadial(Vector2 raw, float innerDeadzone, float outerSaturation = 1)
```

Applies a circular radial deadzone and outer saturation ring, rescaling magnitude linearly to `[0, 1]` while preserving stick angle.

### ApplyTrigger(float, float, float)

```csharp
public static float ApplyTrigger(float raw, float threshold, float outerSaturation = 1)
```

Applies a lower threshold and outer saturation to a trigger in `[0, 1]`.

Signatures without a description:

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(GamepadDeadzone left, GamepadDeadzone right)
public static bool operator ==(GamepadDeadzone left, GamepadDeadzone right)
```
