---
title: "SkeletalHitResult"
description: "Geometric contact result from a raycast, overlap, or sweep against skeletal hit volumes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/SkeletalHitbox.cs)

Geometric contact result from a raycast, overlap, or sweep against skeletal hit volumes.

```csharp
public readonly struct SkeletalHitResult : IEquatable<SkeletalHitResult>
```

## Constructors

### SkeletalHitResult(long, int, int, int, float, float, Vector3, Vector3, int)

```csharp
public SkeletalHitResult(long TargetId, int VolumeId, int JointIndex, int RegionId, float Distance, float Fraction, Vector3 Position, Vector3 Normal, int Priority)
```

Geometric contact result from a raycast, overlap, or sweep against skeletal hit volumes.

## Properties

```csharp
public long TargetId { get; init; }
public int VolumeId { get; init; }
public int JointIndex { get; init; }
public int RegionId { get; init; }
public float Distance { get; init; }
public float Fraction { get; init; }
public Vector3 Position { get; init; }
public Vector3 Normal { get; init; }
public int Priority { get; init; }
```

## Operators

```csharp
public static bool operator !=(SkeletalHitResult left, SkeletalHitResult right)
public static bool operator ==(SkeletalHitResult left, SkeletalHitResult right)
```
