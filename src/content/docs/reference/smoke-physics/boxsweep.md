---
title: "BoxSweep"
description: "Continuous collision queries for axis-aligned boxes under linear displacement."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/BoxSweep.cs)

Continuous collision queries for axis-aligned boxes under linear displacement.

```csharp
public static class BoxSweep
```

## Methods

### TryHit(BoundingBox3, Vector3, BoundingBox3, out BoxSweepHit)

```csharp
public static bool TryHit(BoundingBox3 moving, Vector3 displacement, BoundingBox3 obstacle, out BoxSweepHit hit)
```

Finds the first blocking contact between a moving box and a stationary obstacle.

- Throws `ArgumentException`: A box has zero volume or a component of `displacement` is nonfinite.

A strict initial overlap reports a hit at fraction zero with a zero normal. A touching box may move away or along the obstacle. A path that would enter the obstacle reports its entry face, including at the start or end of the sweep. A path that only grazes the obstacle does not block. Simultaneous entry faces prefer X, then Y, then Z.

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/), [`BoxSweepHit`](/reference/smoke-physics/boxsweephit/)
