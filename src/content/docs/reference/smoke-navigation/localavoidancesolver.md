---
title: "LocalAvoidanceSolver"
description: "Zero-allocation, deterministic local crowd avoidance solver in the XZ plane combining personal-space separation with time-horizon velocity-obstacle steering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/LocalAvoidanceSolver.cs)

Zero-allocation, deterministic local crowd avoidance solver in the XZ plane combining personal-space separation with time-horizon velocity-obstacle steering.

```csharp
public static class LocalAvoidanceSolver
```

## Methods

### ComputeVelocity(in AvoidanceAgent, Vector3, ReadOnlySpan&lt;AvoidanceAgent>, in AvoidanceSettings, int)

```csharp
public static Vector3 ComputeVelocity(in AvoidanceAgent self, Vector3 preferredVelocity, ReadOnlySpan<AvoidanceAgent> neighbors, in AvoidanceSettings settings, int selfIndex = -1)
```

Computes an obstacle-avoiding velocity for `self` while preserving `preferredVelocity`.Y.

### ComputeBatch(ReadOnlySpan&lt;AvoidanceAgent>, ReadOnlySpan&lt;Vector3>, Span&lt;Vector3>, in AvoidanceSettings)

```csharp
public static void ComputeBatch(ReadOnlySpan<AvoidanceAgent> agents, ReadOnlySpan<Vector3> preferredVelocities, Span<Vector3> outputVelocities, in AvoidanceSettings settings)
```

Computes avoidance velocities for a batch of agents without managed allocations.

## Related types

[`AvoidanceAgent`](/reference/smoke-navigation/avoidanceagent/), [`AvoidanceSettings`](/reference/smoke-navigation/avoidancesettings/)
