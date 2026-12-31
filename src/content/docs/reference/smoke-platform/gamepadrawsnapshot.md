---
title: "GamepadRawSnapshot"
description: "Allocation-free raw snapshot produced by native gamepad backends."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/Gamepad.cs)

Allocation-free raw snapshot produced by native gamepad backends.

```csharp
public readonly struct GamepadRawSnapshot : IEquatable<GamepadRawSnapshot>
```

## Constructors

### GamepadRawSnapshot(bool, uint, float, float, float, float, float, float)

```csharp
public GamepadRawSnapshot(bool IsConnected, uint ButtonMask, float LeftX, float LeftY, float RightX, float RightY, float LeftTrigger, float RightTrigger)
```

Allocation-free raw snapshot produced by native gamepad backends.

## Properties

```csharp
public bool IsConnected { get; init; }
public uint ButtonMask { get; init; }
public float LeftX { get; init; }
public float LeftY { get; init; }
public float RightX { get; init; }
public float RightY { get; init; }
public float LeftTrigger { get; init; }
public float RightTrigger { get; init; }
public static GamepadRawSnapshot Disconnected { get; }
```

## Methods

```csharp
public bool IsButtonDown(GamepadButton button)
public float GetAxis(GamepadAxis axis)
```

## Operators

```csharp
public static bool operator !=(GamepadRawSnapshot left, GamepadRawSnapshot right)
public static bool operator ==(GamepadRawSnapshot left, GamepadRawSnapshot right)
```

## Related types

[`GamepadAxis`](/reference/smoke-platform/gamepadaxis/), [`GamepadButton`](/reference/smoke-platform/gamepadbutton/)
