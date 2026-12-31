---
title: "IParallelJob"
description: "Stateless or per-worker-indexed work item executed across a JobCoordinator."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/JobCoordinator.cs)

Stateless or per-worker-indexed work item executed across a [`JobCoordinator`](/reference/smoke-core/jobcoordinator/). Implement on a reusable class to dispatch parallel loops with zero heap allocations.

```csharp
public interface IParallelJob
```

## Methods

```csharp
void Execute(int index, int workerIndex)
```
