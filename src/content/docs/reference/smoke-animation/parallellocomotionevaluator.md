---
title: "ParallelLocomotionEvaluator"
description: "Pre-allocates one LocomotionWorkspace per worker thread of a JobCoordinator so skeletal pose sampling and blending across crowds run in parallel with zero per-frame allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/ParallelLocomotionEvaluator.cs)

Pre-allocates one [`LocomotionWorkspace`](/reference/smoke-animation/locomotionworkspace/) per worker thread of a [`JobCoordinator`](/reference/smoke-core/jobcoordinator/) so skeletal pose sampling and blending across crowds run in parallel with zero per-frame allocations.

```csharp
public sealed class ParallelLocomotionEvaluator : IParallelJob
```

## Constructors

```csharp
public ParallelLocomotionEvaluator(int workerCount, int jointCount)
```

## Properties

```csharp
public int WorkerCount { get; }
public int JointCount { get; }
```

## Methods

```csharp
public void EvaluateBatch(JobCoordinator coordinator, int itemCount, int minBatchSize, IParallelLocomotionTask task)
```

## Related types

[`IParallelLocomotionTask`](/reference/smoke-animation/iparallellocomotiontask/), [`IParallelJob`](/reference/smoke-core/iparalleljob/), [`JobCoordinator`](/reference/smoke-core/jobcoordinator/)
