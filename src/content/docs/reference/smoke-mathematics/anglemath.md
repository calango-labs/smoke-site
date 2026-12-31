---
title: "AngleMath"
description: "Portable radian angle helpers for yaw, camera orbit, and steering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](/source/src/Smoke.Mathematics/AngleMath.cs)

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
