---
title: "IParallelJob"
description: "Stateless or per-worker-indexed work item executed across a JobCoordinator."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](/source/src/Smoke.Core/JobCoordinator.cs)

Stateless or per-worker-indexed work item executed across a [`JobCoordinator`](/reference/smoke-core/jobcoordinator/). Implement on a reusable class to dispatch parallel loops with zero heap allocations.

```csharp
public interface IParallelJob
```

## Methods

```csharp
void Execute(int index, int workerIndex)
```
