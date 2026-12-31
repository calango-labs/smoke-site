---
title: "ImpactTargetVolume"
description: "Typed target or occluder volume used in allocation-free impact resolution."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ImpactResolution.cs)

Typed target or occluder volume used in allocation-free impact resolution.

```csharp
public readonly struct ImpactTargetVolume : IEquatable<ImpactTargetVolume>
```

## Constructors

### ImpactTargetVolume(long, int, int, Vector3, Vector3, int)

```csharp
public ImpactTargetVolume(long TargetId, int RegionId, int MaterialId, Vector3 Center, Vector3 HalfExtents, int Priority = 0)
```

Typed target or occluder volume used in allocation-free impact resolution.

## Properties

```csharp
public long TargetId { get; init; }
public int RegionId { get; init; }
public int MaterialId { get; init; }
public Vector3 Center { get; init; }
public Vector3 HalfExtents { get; init; }
public int Priority { get; init; }
```

## Operators

```csharp
public static bool operator !=(ImpactTargetVolume left, ImpactTargetVolume right)
public static bool operator ==(ImpactTargetVolume left, ImpactTargetVolume right)
```
