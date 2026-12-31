---
title: "PoseVelocityEstimator"
description: "Allocation-free estimator for world-space linear and angular velocities of articulated body frames across animation steps, supporting animation-to-ragdoll handoff without velocity loss or double-counting."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseVelocityEstimator.cs)

Allocation-free estimator for world-space linear and angular velocities of articulated body frames across animation steps, supporting animation-to-ragdoll handoff without velocity loss or double-counting.

```csharp
public sealed class PoseVelocityEstimator
```

## Constructors

```csharp
public PoseVelocityEstimator(int bodyCount)
```

## Properties

```csharp
public int BodyCount { get; }
public bool HasHistory { get; }
public ReadOnlySpan<Vector3> LinearVelocities { get; }
public ReadOnlySpan<Vector3> AngularVelocities { get; }
```

## Methods

### Reset()

```csharp
public void Reset()
```

Clears pose history and zeroes estimated velocities (use on teleport, spawn, or pool reuse).

### Observe(ReadOnlySpan&lt;RagdollWorldPose>, float, float, float, float)

```csharp
public void Observe(ReadOnlySpan<RagdollWorldPose> currentBodies, float deltaSeconds, float maxLinearSpeed = Infinity, float maxAngularSpeed = Infinity, float teleportDistanceThreshold = Infinity)
```

Records the latest world-space body poses sampled on a fixed simulation step and updates linear and angular velocity estimates. When no prior sample exists, `deltaSeconds` is too small, or any body jumps farther than `teleportDistanceThreshold`, velocities are safely zeroed.

### ComputeBodyVelocities(ReadOnlySpan&lt;RagdollWorldPose>, ReadOnlySpan&lt;RagdollWorldPose>, float, Span&lt;Vector3>, Span&lt;Vector3>, float, float)

```csharp
public static void ComputeBodyVelocities(ReadOnlySpan<RagdollWorldPose> previousBodies, ReadOnlySpan<RagdollWorldPose> currentBodies, float deltaSeconds, Span<Vector3> linearVelocities, Span<Vector3> angularVelocities, float maxLinearSpeed = Infinity, float maxAngularSpeed = Infinity)
```

Computes per-body world linear and angular velocities between `previousBodies` and `currentBodies` separated by `deltaSeconds`. Handles `q`/`-q` hemisphere equivalence, near-180-degree rotations, zero/tiny timesteps, and non-finite inputs safely.

### ComputeRigidActorBodyVelocities(Vector3, Vector3, Vector3, ReadOnlySpan&lt;RagdollWorldPose>, Span&lt;Vector3>, Span&lt;Vector3>)

```csharp
public static void ComputeRigidActorBodyVelocities(Vector3 actorWorldPosition, Vector3 actorLinearVelocity, Vector3 actorAngularVelocity, ReadOnlySpan<RagdollWorldPose> bodyWorldPoses, Span<Vector3> linearVelocities, Span<Vector3> angularVelocities)
```

Computes rigid-body world velocities for bodies attached to a moving/rotating actor using `vBody = actorLinearVelocity + cross(actorAngularVelocity, bodyPos - actorWorldPosition)`. Use when no per-joint pose history is available (never add on top of world-space pose differences).

## Related types

[`RagdollWorldPose`](/reference/smoke-animation/ragdollworldpose/)
