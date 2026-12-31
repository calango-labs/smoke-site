---
title: "TwoBoneIkSolver"
description: "Allocation-free analytical 3D Two-Bone IK solver for runtime effector placement."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/TwoBoneIkSolver.cs)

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
