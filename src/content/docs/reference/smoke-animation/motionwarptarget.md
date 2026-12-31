---
title: "MotionWarpTarget"
description: "World-space target transform for MotionWarper."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/MotionWarper.cs)

World-space target transform for [`MotionWarper`](/reference/smoke-animation/motionwarper/).

```csharp
public readonly struct MotionWarpTarget : IEquatable<MotionWarpTarget>
```

## Constructors

### MotionWarpTarget(Vector3, float, bool, bool)

```csharp
public MotionWarpTarget(Vector3 WorldPosition, float WorldYawRadians, bool WarpPosition = true, bool WarpRotation = true)
```

World-space target transform for [`MotionWarper`](/reference/smoke-animation/motionwarper/).

## Properties

```csharp
public Vector3 WorldPosition { get; init; }
public float WorldYawRadians { get; init; }
public bool WarpPosition { get; init; }
public bool WarpRotation { get; init; }
```

## Operators

```csharp
public static bool operator !=(MotionWarpTarget left, MotionWarpTarget right)
public static bool operator ==(MotionWarpTarget left, MotionWarpTarget right)
```
