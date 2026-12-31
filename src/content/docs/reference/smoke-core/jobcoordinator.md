---
title: "JobCoordinator"
description: "Lightweight, zero-allocation fixed-worker thread pool shared across Engine subsystems (physics, animation pose evaluation, culling, and AI)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/JobCoordinator.cs)

Lightweight, zero-allocation fixed-worker thread pool shared across Engine subsystems (physics, animation pose evaluation, culling, and AI). Worker index 0 is always the calling thread.

```csharp
public sealed class JobCoordinator : IDisposable
```

## Constructors

```csharp
public JobCoordinator(int? workerCount = null)
```

## Properties

```csharp
public static int RecommendedWorkerCount { get; }
public int WorkerCount { get; }
```

## Methods

### DispatchWorkers(int, Action&lt;int>)

```csharp
public void DispatchWorkers(int activeWorkerCount, Action<int> workerBody)
```

Runs `workerBody` across up to `activeWorkerCount` workers (with worker 0 executing on the calling thread) and waits until all active workers complete.

### ParallelFor(int, int, IParallelJob)

```csharp
public void ParallelFor(int itemCount, int minBatchSize, IParallelJob job)
```

Executes `job` across `[0, itemCount)` in work-stealing batches of `minBatchSize` with zero steady-state heap allocations.

### ParallelForRange(int, int, Action&lt;int, int, int>)

```csharp
public void ParallelForRange(int itemCount, int minBatchSize, Action<int, int, int> rangeBody)
```

Executes a cached `rangeBody` delegate `(startInclusive, endExclusive, workerIndex)` across `[0, itemCount)` in work-stealing batches of `minBatchSize`.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`IParallelJob`](/reference/smoke-core/iparalleljob/)
