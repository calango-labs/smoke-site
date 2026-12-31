---
title: "MotionWarpWindow"
description: "Normalized clip phase window [StartPhase, EndPhase] during which root warping is active."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/MotionWarper.cs)

Normalized clip phase window \[StartPhase, EndPhase\] during which root warping is active.

```csharp
public readonly struct MotionWarpWindow : IEquatable<MotionWarpWindow>
```

## Constructors

### MotionWarpWindow(float, float)

```csharp
public MotionWarpWindow(float StartPhase, float EndPhase)
```

Normalized clip phase window \[StartPhase, EndPhase\] during which root warping is active.

## Properties

```csharp
public float StartPhase { get; init; }
public float EndPhase { get; init; }
```

## Operators

```csharp
public static bool operator !=(MotionWarpWindow left, MotionWarpWindow right)
public static bool operator ==(MotionWarpWindow left, MotionWarpWindow right)
```
