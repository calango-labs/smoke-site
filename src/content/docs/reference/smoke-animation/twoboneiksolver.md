---
title: "TwoBoneIkSolver"
description: "Allocation-free analytical 3D Two-Bone IK solver for runtime effector placement."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/TwoBoneIkSolver.cs)

Allocation-free analytical 3D Two-Bone IK solver for runtime effector placement.

```csharp
public static class TwoBoneIkSolver
```

## Methods

### ReachLimits(float, float)

```csharp
public static (float Min, float Max) ReachLimits(float upper, float lower)
```

Reachable distances excluding fully folded and straight singularities.

Signatures without a description:

```csharp
public static TwoBoneIkSolution Solve(in TwoBoneIkTarget target)
```

## Related types

[`TwoBoneIkSolution`](/reference/smoke-animation/twoboneiksolution/), [`TwoBoneIkTarget`](/reference/smoke-animation/twoboneiktarget/)
