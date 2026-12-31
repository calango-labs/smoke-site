---
title: "PoseDeadBlender"
description: "Allocation-free Dead Blending transition blender (Daniel Holden, 2023)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseDeadBlender.cs)

Allocation-free Dead Blending transition blender (Daniel Holden, 2023). Captures only the outgoing pose and its finite-difference velocity at the cut, extrapolates it forward with exponential velocity decay, and crossfades smoothly into the incoming destination pose without needing to rewind or re-sample the destination clip.

```csharp
public sealed class PoseDeadBlender
```

## Constructors

```csharp
public PoseDeadBlender(int jointCount, float velocityDecayHalfLifeSeconds = 0.08)
```

## Properties

```csharp
public int JointCount { get; }
public bool IsActive { get; }
public float BlendWeight { get; }
```

## Methods

### Observe(ReadOnlySpan&lt;JointTransform>, float)

```csharp
public void Observe(ReadOnlySpan<JointTransform> pose, float deltaSeconds)
```

Records the latest evaluated pose and updates clamped finite-difference velocities.

### Begin(float)

```csharp
public void Begin(float blendDurationSeconds)
```

Begins a dead blend from the most recently observed pose and velocity.

### BeginFrom(ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, float, float)

```csharp
public void BeginFrom(ReadOnlySpan<JointTransform> sourcePose, ReadOnlySpan<JointTransform> previousSourcePose, float stepSeconds, float blendDurationSeconds)
```

Begins a dead blend from an explicit outgoing pose snapshot pair.

### Apply(Span&lt;JointTransform>, float)

```csharp
public void Apply(Span<JointTransform> destinationPose, float deltaSeconds)
```

Extrapolates the outgoing dead-reckoned pose with decaying velocity and blends it smoothly into `destinationPose`. Call with `deltaSeconds` = 0 on the cut frame for exact pose continuity.

Signatures without a description:

```csharp
public void Cancel()
public void Reset()
```

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/)
