---
title: "IParallelLocomotionTask"
description: "Callback evaluated in parallel across a JobCoordinator using a worker-local LocomotionWorkspace."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/ParallelLocomotionEvaluator.cs)

Callback evaluated in parallel across a [`JobCoordinator`](/reference/smoke-core/jobcoordinator/) using a worker-local [`LocomotionWorkspace`](/reference/smoke-animation/locomotionworkspace/). Implement on a reusable object for zero-allocation evaluation.

```csharp
public interface IParallelLocomotionTask
```

## Methods

```csharp
void Evaluate(int index, LocomotionWorkspace workspace)
```

## Related types

[`LocomotionWorkspace`](/reference/smoke-animation/locomotionworkspace/)
