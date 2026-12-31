---
title: "WorldHitVolume"
description: "Evaluated world-space hitbox volume ready for zero-allocation geometric queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/SkeletalHitbox.cs)

Evaluated world-space hitbox volume ready for zero-allocation geometric queries.

```csharp
public readonly struct WorldHitVolume : IEquatable<WorldHitVolume>
```

## Constructors

### WorldHitVolume(long, int, int, int, uint, int, HitVolumeShapeKind, bool, Vector3, Quaternion, Vector3, BoundingBox3)

```csharp
public WorldHitVolume(long TargetId, int VolumeId, int JointIndex, int RegionId, uint LayerMask, int Priority, HitVolumeShapeKind Shape, bool Active, Vector3 Center, Quaternion Orientation, Vector3 Dimensions, BoundingBox3 Bounds)
```

Evaluated world-space hitbox volume ready for zero-allocation geometric queries.

## Properties

```csharp
public long TargetId { get; init; }
public int VolumeId { get; init; }
public int JointIndex { get; init; }
public int RegionId { get; init; }
public uint LayerMask { get; init; }
public int Priority { get; init; }
public HitVolumeShapeKind Shape { get; init; }
public bool Active { get; init; }
public Vector3 Center { get; init; }
public Quaternion Orientation { get; init; }
public Vector3 Dimensions { get; init; }
public BoundingBox3 Bounds { get; init; }
```

## Operators

```csharp
public static bool operator !=(WorldHitVolume left, WorldHitVolume right)
public static bool operator ==(WorldHitVolume left, WorldHitVolume right)
```

## Related types

[`HitVolumeShapeKind`](/reference/smoke-combat/hitvolumeshapekind/), [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
