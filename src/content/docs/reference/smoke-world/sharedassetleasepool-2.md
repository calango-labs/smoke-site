---
title: "SharedAssetLeasePool<TKey, TResource>"
description: "Reference-counted ownership pool for shared resources (e.g., models, textures) referenced by multiple streamed regions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SharedAssetLeasePool.cs)

Reference-counted ownership pool for shared resources (e.g., models, textures) referenced by multiple streamed regions. Coalesces concurrent loads of the same key, rolls back partial multi-key acquisitions, and disposes each resource exactly once when its final reference is released.

```csharp
public sealed class SharedAssetLeasePool<TKey, TResource> : IAsyncDisposable where TKey : notnull where TResource : class, IDisposable
```

## Constructors

```csharp
public SharedAssetLeasePool(Func<TKey, CancellationToken, Task<TResource>> load, IEqualityComparer<TKey>? comparer = null, Action<TResource>? ownerThreadDispose = null)
```

## Properties

```csharp
public int TotalAcquisitions { get; }
public int TotalLoads { get; }
public int TotalReleases { get; }
public int TotalDisposals { get; }
public int ActiveResourceCount { get; }
```

## Methods

### AcquireAsync(TKey, CancellationToken)

```csharp
public Task<TResource> AcquireAsync(TKey key, CancellationToken cancellationToken = default)
```

Acquires a reference to `key`, coalescing concurrent loads.

### AcquireAllAsync(IReadOnlyList&lt;TKey>, CancellationToken)

```csharp
public Task<TResource[]> AcquireAllAsync(IReadOnlyList<TKey> keys, CancellationToken cancellationToken = default)
```

Acquires all `keys` atomically; if any key fails or cancels, releases only the references acquired by this call.

### Release(TKey)

```csharp
public void Release(TKey key)
```

Releases one reference to `key`; disposes the resource once when count reaches zero.

### DrainDeferredDisposals()

```csharp
public int DrainDeferredDisposals()
```

Drains deferred owner-thread disposals when an owner-thread disposer was configured.

Signatures without a description:

```csharp
public ValueTask DisposeAsync()
```
