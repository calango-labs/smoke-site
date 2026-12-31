---
title: "MeleeSweepHit"
description: "One target collected by a multi-target melee arc sweep, ordered from closest to furthest."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/MeleeSweep.cs)

One target collected by a multi-target melee arc sweep, ordered from closest to furthest.

```csharp
public readonly struct MeleeSweepHit : IEquatable<MeleeSweepHit>
```

## Constructors

### MeleeSweepHit(int, float, float)

```csharp
public MeleeSweepHit(int TargetIndex, float DistanceSquared, float ArcAlignment)
```

One target collected by a multi-target melee arc sweep, ordered from closest to furthest.

## Properties

```csharp
public int TargetIndex { get; init; }
public float DistanceSquared { get; init; }
public float ArcAlignment { get; init; }
```

## Operators

```csharp
public static bool operator !=(MeleeSweepHit left, MeleeSweepHit right)
public static bool operator ==(MeleeSweepHit left, MeleeSweepHit right)
```
