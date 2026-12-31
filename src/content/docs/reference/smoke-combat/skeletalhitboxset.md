---
title: "SkeletalHitboxSet"
description: "Opt-in, allocation-free (after construction) collection of skeletal query volumes bound to an arbitrary skeleton's pre-resolved joint indices."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/SkeletalHitbox.cs)

Opt-in, allocation-free (after construction) collection of skeletal query volumes bound to an arbitrary skeleton's pre-resolved joint indices. Updates explicitly from model-space joint transforms (never skinning palette matrices) and an actor world transform without requiring a renderer, window, GPU, or physics bodies.

```csharp
public sealed class SkeletalHitboxSet
```

## Constructors

```csharp
public SkeletalHitboxSet(long targetId, ReadOnlySpan<SkeletalHitVolumeDescriptor> descriptors)
```

## Properties

### MovementProxy

```csharp
public CharacterController? MovementProxy { get; set; }
```

Optional movement proxy to ignore when resolving fallback character hits. Clear to `null` when the controller is disposed.

Signatures without a description:

```csharp
public long TargetId { get; }
public int VolumeCount { get; }
public bool HasActiveVolumes { get; }
public BoundingBox3 AggregateBounds { get; }
public ReadOnlySpan<SkeletalHitVolumeDescriptor> Descriptors { get; }
public ReadOnlySpan<WorldHitVolume> WorldVolumes { get; }
```

## Methods

### SetVolumeEnabled(int, bool)

```csharp
public bool SetVolumeEnabled(int volumeId, bool enabled)
```

Enables or disables a specific volume by `volumeId`. Re-enabling immediately reactivates the volume only if it was validly evaluated during the most recent [`SkeletalHitboxSet.UpdateFromModelTransforms`](/reference/smoke-combat/skeletalhitboxset/) call; otherwise it remains inactive until the next pose update.

### SetRegionEnabled(int, bool)

```csharp
public int SetRegionEnabled(int regionId, bool enabled)
```

Enables or disables all volumes belonging to `regionId`. Re-enabling immediately reactivates only volumes that were validly evaluated in the most recent pose update.

### IsVolumeEnabled(int)

```csharp
public bool IsVolumeEnabled(int volumeId)
```

Returns whether the first volume matching `volumeId` is currently enabled.

### UpdateFromModelTransforms(ReadOnlySpan&lt;Matrix4x4>, in Matrix4x4)

```csharp
public void UpdateFromModelTransforms(ReadOnlySpan<Matrix4x4> modelJointTransforms, in Matrix4x4 actorWorldTransform)
```

Evaluates all enabled volumes into world space from model-space joint transforms (e.g. produced by `SkeletonPose.ComputeModelTransforms`, NOT skinning palette matrices) composed with `actorWorldTransform`.

Scale contract: uniform and non-uniform scales are extracted along each volume's local basis axes. Spheres use the maximum absolute axis scale (conservative bound under non-uniform scale); capsules scale half-segment length along local +Y and radius by the maximum radial (X/Z) scale; oriented boxes scale each half-extent by its corresponding axis scale. Shear is approximated by orthonormalizing the local basis. Joints with non-finite, singular, or degenerate (&lt;= 1e-6) transforms are marked inactive.

### EvaluateInto(long, ReadOnlySpan&lt;SkeletalHitVolumeDescriptor>, ReadOnlySpan&lt;Matrix4x4>, in Matrix4x4, Span&lt;WorldHitVolume>, out BoundingBox3)

```csharp
public static bool EvaluateInto(long targetId, ReadOnlySpan<SkeletalHitVolumeDescriptor> descriptors, ReadOnlySpan<Matrix4x4> modelJointTransforms, in Matrix4x4 actorWorldTransform, Span<WorldHitVolume> destination, out BoundingBox3 aggregateBounds)
```

Stateless helper that evaluates descriptors into a caller-owned `destination` buffer with zero heap allocations.

## Related types

[`SkeletalHitVolumeDescriptor`](/reference/smoke-combat/skeletalhitvolumedescriptor/), [`WorldHitVolume`](/reference/smoke-combat/worldhitvolume/), [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/), [`CharacterController`](/reference/smoke-physics/charactercontroller/)
