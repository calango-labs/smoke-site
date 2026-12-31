---
title: "SkeletalHitVolumeDescriptor"
description: "Immutable descriptor binding a geometric query volume to a pre-resolved skeleton joint index and a consumer-defined opaque region identifier."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/SkeletalHitbox.cs)

Immutable descriptor binding a geometric query volume to a pre-resolved skeleton joint index and a consumer-defined opaque region identifier.

```csharp
public readonly struct SkeletalHitVolumeDescriptor : IEquatable<SkeletalHitVolumeDescriptor>
```

## Constructors

### SkeletalHitVolumeDescriptor(int, int, int, HitVolumeShapeKind, Vector3, Quaternion, Vector3, uint, int, bool)

```csharp
public SkeletalHitVolumeDescriptor(int VolumeId, int JointIndex, int RegionId, HitVolumeShapeKind Shape, Vector3 LocalOffset, Quaternion LocalRotation, Vector3 Dimensions, uint LayerMask = 4294967295, int Priority = 0, bool Enabled = true)
```

Immutable descriptor binding a geometric query volume to a pre-resolved skeleton joint index and a consumer-defined opaque region identifier.

## Properties

```csharp
public int VolumeId { get; init; }
public int JointIndex { get; init; }
public int RegionId { get; init; }
public HitVolumeShapeKind Shape { get; init; }
public Vector3 LocalOffset { get; init; }
public Quaternion LocalRotation { get; init; }
public Vector3 Dimensions { get; init; }
public uint LayerMask { get; init; }
public int Priority { get; init; }
public bool Enabled { get; init; }
```

## Methods

### Sphere(int, int, int, Vector3, float, uint, int, bool)

```csharp
public static SkeletalHitVolumeDescriptor Sphere(int volumeId, int jointIndex, int regionId, Vector3 localOffset, float radius, uint layerMask = 4294967295, int priority = 0, bool enabled = true)
```

Creates a sphere volume attached to `jointIndex`.

### Capsule(int, int, int, Vector3, Quaternion, float, float, uint, int, bool)

```csharp
public static SkeletalHitVolumeDescriptor Capsule(int volumeId, int jointIndex, int regionId, Vector3 localOffset, Quaternion localRotation, float radius, float halfSegmentLength, uint layerMask = 4294967295, int priority = 0, bool enabled = true)
```

Creates a capsule volume aligned along its local +Y axis attached to `jointIndex`. Total height is `2 * halfSegmentLength + 2 * radius`.

### OrientedBox(int, int, int, Vector3, Quaternion, Vector3, uint, int, bool)

```csharp
public static SkeletalHitVolumeDescriptor OrientedBox(int volumeId, int jointIndex, int regionId, Vector3 localOffset, Quaternion localRotation, Vector3 halfExtents, uint layerMask = 4294967295, int priority = 0, bool enabled = true)
```

Creates an oriented box volume attached to `jointIndex`.

## Operators

```csharp
public static bool operator !=(SkeletalHitVolumeDescriptor left, SkeletalHitVolumeDescriptor right)
public static bool operator ==(SkeletalHitVolumeDescriptor left, SkeletalHitVolumeDescriptor right)
```

## Related types

[`HitVolumeShapeKind`](/reference/smoke-combat/hitvolumeshapekind/)
