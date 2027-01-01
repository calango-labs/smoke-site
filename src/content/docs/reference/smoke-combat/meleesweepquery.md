---
title: "MeleeSweepQuery"
description: "Allocation-free multi-target melee arc sweep built on MeleeArcQuery and MeleeContact."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Combat/MeleeSweep.cs)

Allocation-free multi-target melee arc sweep built on [`MeleeArcQuery`](/reference/smoke-combat/meleearcquery/) and [`MeleeContact`](/reference/smoke-combat/meleecontact/). Collects up to `maxTargets` unoccluded living targets sorted by planar distance ascending.

```csharp
public static class MeleeSweepQuery
```

## Methods

```csharp
public static int CollectHits(in MeleeArcQuery arc, IRaycastSource physicsWorld, Vector3 attackerFeet, ReadOnlySpan<Vector3> targetFeetPositions, ReadOnlySpan<bool> targetAlive, Span<MeleeSweepHit> destination, int maxTargets, float rayHeightMeters = 1.1, float targetRadiusMeters = 0.05)
```

## Related types

[`MeleeArcQuery`](/reference/smoke-combat/meleearcquery/), [`MeleeSweepHit`](/reference/smoke-combat/meleesweephit/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
