---
title: "MeleeSweepQuery"
description: "Allocation-free multi-target melee arc sweep built on MeleeArcQuery and MeleeContact."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/MeleeSweep.cs)

Allocation-free multi-target melee arc sweep built on [`MeleeArcQuery`](/reference/smoke/meleearcquery/) and [`MeleeContact`](/reference/smoke-combat/meleecontact/). Collects up to `maxTargets` unoccluded living targets sorted by planar distance ascending.

```csharp
public static class MeleeSweepQuery
```

## Methods

```csharp
public static int CollectHits(in MeleeArcQuery arc, IRaycastSource physicsWorld, Vector3 attackerFeet, ReadOnlySpan<Vector3> targetFeetPositions, ReadOnlySpan<bool> targetAlive, Span<MeleeSweepHit> destination, int maxTargets, float rayHeightMeters = 1.1, float targetRadiusMeters = 0.05)
```

## Related types

[`MeleeSweepHit`](/reference/smoke-combat/meleesweephit/), [`MeleeArcQuery`](/reference/smoke/meleearcquery/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
