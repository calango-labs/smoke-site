---
title: "NavMeshAsyncUpdater"
description: "Non-blocking, zero-allocation background scheduler for NavMeshWorld.UpdateDynamicObstacles using a cached IThreadPoolWorkItem and Interlocked in-flight serialization."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshAsyncUpdater.cs)

Non-blocking, zero-allocation background scheduler for [`NavMeshWorld.UpdateDynamicObstacles`](/reference/smoke-navigation/navmeshworld/) using a cached `IThreadPoolWorkItem` and `Interlocked` in-flight serialization. Callers should wait for idle ([`NavMeshAsyncUpdater.WaitForIdle`](/reference/smoke-navigation/navmeshasyncupdater/)) before issuing queries or mutating obstacles on the world.

```csharp
public sealed class NavMeshAsyncUpdater : IThreadPoolWorkItem, IDisposable
```

## Constructors

```csharp
public NavMeshAsyncUpdater(NavMeshWorld world)
```

## Properties

### IsUpdating

```csharp
public bool IsUpdating { get; }
```

True while a background tile-cache rebake batch is currently running.

### CompletedUpdateBatches

```csharp
public int CompletedUpdateBatches { get; }
```

Total number of background update batches completed.

### LastBatchCompletedAll

```csharp
public bool LastBatchCompletedAll { get; }
```

True when the most recently completed batch returned `true` (no dirty tiles left).

## Methods

### TryScheduleUpdate(int)

```csharp
public bool TryScheduleUpdate(int maxUpdatesPerBatch = 8)
```

Queues an asynchronous obstacle update batch on the thread pool with zero heap allocations. Returns `false` if an update batch is already in flight or the updater is disposed.

### WaitForIdle()

```csharp
public void WaitForIdle()
```

Blocks until any in-flight obstacle update batch finishes.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`NavMeshWorld`](/reference/smoke-navigation/navmeshworld/)
