---
title: "AimChainSolver"
description: "Aim IK over a bone chain, in the manner of Final IK's AimIK: after the animation pose, the chain turns so an aim axis carried by an end joint (a weapon's barrel, held by the hand) points at a target."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AimChainSolver.cs)

Aim IK over a bone chain, in the manner of Final IK's AimIK: after the animation pose, the chain turns so an aim axis carried by an end joint (a weapon's barrel, held by the hand) points at a target. Each iteration walks the chain from its root (CCD) and turns every bone by its share of the remaining error, so the lower spine takes a little and the chest finishes the turn. The pose keeps its animated character; only the aim converges.

```csharp
public sealed class AimChainSolver
```

Positions and directions are in model space. Allocation-free after construction.

## Constructors

### AimChainSolver(Skeleton, ReadOnlySpan&lt;int>, ReadOnlySpan&lt;float>, int, float)

```csharp
public AimChainSolver(Skeleton skeleton, ReadOnlySpan<int> chain, ReadOnlySpan<float> shares, int iterations = 3, float maxAngleRadians = 1.2)
```

- `skeleton`: The skeleton the poses use.
- `chain`: Bones turned by the solver, from the root of the chain toward the aim joint.
- `shares`: Share of the remaining error each bone removes per iteration, in (0, 1\].
- `iterations`: Passes over the chain.
- `maxAngleRadians`: Largest correction applied in one solve; larger errors are only partly corrected.

## Properties

```csharp
public int Iterations { get; }
public float MaxAngleRadians { get; }
```

## Methods

### AimError(ReadOnlySpan&lt;Matrix4x4>, int, Vector3, Vector3, Vector3)

```csharp
public static float AimError(ReadOnlySpan<Matrix4x4> model, int aimJoint, Vector3 originLocal, Vector3 behindLocal, Vector3 target)
```

Angle between the aim axis and the direction to `target` for the pose in `model`.

### Solve(Span&lt;JointTransform>, Span&lt;Matrix4x4>, int, Vector3, Vector3, Vector3, float)

```csharp
public float Solve(Span<JointTransform> pose, Span<Matrix4x4> model, int aimJoint, Vector3 originLocal, Vector3 behindLocal, Vector3 target, float weight)
```

Turns the chain in `pose` so the axis from `behindLocal` to `originLocal` (points in `aimJoint`'s space, e.g. ejection port and muzzle) points at `target`. Returns the remaining error in radians.

- `model`: Scratch for model transforms, one per joint; holds the solved pose's transforms on return.
- `weight`: Blend between the animated chain (0) and the solved chain (1), typically the aim pose weight.

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
