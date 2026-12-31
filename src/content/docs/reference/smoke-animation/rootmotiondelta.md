---
title: "RootMotionDelta"
description: "Extracted root translation and yaw delta over one animation advance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/RootMotionExtractor.cs)

Extracted root translation and yaw delta over one animation advance.

```csharp
public readonly struct RootMotionDelta : IEquatable<RootMotionDelta>
```

Represents a 3D translation and a planar yaw rotation in radians around `UnitY`, not an arbitrary 6-DOF rigid transform: scale is ignored and pitch/roll are projected onto horizontal yaw.

## Constructors

### RootMotionDelta(Vector3, float)

```csharp
public RootMotionDelta(Vector3 TranslationDelta, float YawDeltaRadians)
```

Extracted root translation and yaw delta over one animation advance.

Represents a 3D translation and a planar yaw rotation in radians around `UnitY`, not an arbitrary 6-DOF rigid transform: scale is ignored and pitch/roll are projected onto horizontal yaw.

## Properties

```csharp
public Vector3 TranslationDelta { get; init; }
public float YawDeltaRadians { get; init; }
```

## Operators

```csharp
public static bool operator !=(RootMotionDelta left, RootMotionDelta right)
public static bool operator ==(RootMotionDelta left, RootMotionDelta right)
```
