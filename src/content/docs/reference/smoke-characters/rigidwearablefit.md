---
title: "RigidWearableFit"
description: "Fits a rigid wearable to a skinned surface along its authored attachment axis."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/RigidWearableFit.cs)

Fits a rigid wearable to a skinned surface along its authored attachment axis.

```csharp
public sealed class RigidWearableFit
```

Measure during preparation or on a geometry change. Pose offsets need only the current joint palette.

## Constructors

```csharp
public RigidWearableFit(SkinnedMeshData wearable, Matrix4x4 bindMount, Matrix4x4[] restPalette)
```

## Methods

```csharp
public Matrix4x4 MountFrame(ReadOnlySpan<Matrix4x4> palette)
public Vector3 PosedOffset(Vector3 bindOffset, ReadOnlySpan<Matrix4x4> palette)
public Vector3 FitBindOffset(SkinnedMeshData body, float clearance)
public float MeasureGap(SkinnedMeshData body, ReadOnlySpan<Matrix4x4> palette, Vector3 bindOffset)
```

## Related types

[`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/)
