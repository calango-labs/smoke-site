---
title: "AngleMath"
description: "Portable radian angle helpers for yaw, camera orbit, and steering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/AngleMath.cs)

Portable radian angle helpers for yaw, camera orbit, and steering.

```csharp
public static class AngleMath
```

## Methods

### WrapAngle(float)

```csharp
public static float WrapAngle(float angle)
```

Wraps a finite angle in radians into \[-π, π\].

### TurnToward(float, float, float)

```csharp
public static float TurnToward(float current, float target, float maxDelta)
```

Advances `current` toward `target` along the shorter arc by at most `maxDelta`.
