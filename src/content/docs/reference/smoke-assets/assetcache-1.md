---
title: "AssetCache<T>"
description: "Unified, Native AOT-safe asset cache with generational handles, reference counting, asynchronous loading, and timestamp-based hot-reload."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AssetCache.cs)

Unified, Native AOT-safe asset cache with generational handles, reference counting, asynchronous loading, and timestamp-based hot-reload. Lookups via [`AssetCache.TryGet`](/reference/smoke-assets/assetcache-1/) and [`AssetCache.GetState`](/reference/smoke-assets/assetcache-1/) allocate zero bytes.

```csharp
public sealed class AssetCache<T> : IDisposable where T : class
```

## Constructors

```csharp
public AssetCache(int initialCapacity = 32, StringComparer? keyComparer = null)
```

## Properties

```csharp
public int ActiveCount { get; }
```

## Methods

### Acquire(string, Func&lt;string, T>)

```csharp
public AssetHandle<T> Acquire(string key, Func<string, T> loader)
```

Acquires a cached asset synchronously, invoking `loader` only on cache miss. Waits for any pending load. Pair each successful acquisition with [`AssetCache.Release`](/reference/smoke-assets/assetcache-1/).

### Acquire(string, Func&lt;string, T>, out bool)

```csharp
public AssetHandle<T> Acquire(string key, Func<string, T> loader, out bool startedLoad)
```

Acquires a ready asset and reports whether this call started the load.

### AcquireAsync(string, Func&lt;string, CancellationToken, Task&lt;T>>, CancellationToken)

```csharp
public (AssetHandle<T> Handle, Task LoadTask) AcquireAsync(string key, Func<string, CancellationToken, Task<T>> loader, CancellationToken cancellationToken = default)
```

Acquires a handle immediately and loads the asset asynchronously on a cache miss. Concurrent acquisitions share the pending task. Inspect the handle for the result and release it even on failure. The caller that starts the load supplies the cancellation token for the shared operation.

### TryAddRef(AssetHandle&lt;T>)

```csharp
public bool TryAddRef(AssetHandle<T> handle)
```

Increments the reference count for an existing valid handle.

### Release(AssetHandle&lt;T>)

```csharp
public bool Release(AssetHandle<T> handle)
```

Decrements the reference count for `handle`. When the count reaches zero, the slot is invalidated and the cached asset is disposed if it implements `IDisposable`.

### GetState(AssetHandle&lt;T>)

```csharp
public AssetLoadState GetState(AssetHandle<T> handle)
```

Returns the current load state of `handle` without allocating.

### GetVersion(AssetHandle&lt;T>)

```csharp
public long GetVersion(AssetHandle<T> handle)
```

Returns the monotonic content version of `handle` (incremented on initial load and hot-reload).

### TryGet(AssetHandle&lt;T>, out T?)

```csharp
public bool TryGet(AssetHandle<T> handle, out T? asset)
```

Resolves a ready asset by handle without allocating.

### TryFindHandle(string, out AssetHandle&lt;T>)

```csharp
public bool TryFindHandle(string key, out AssetHandle<T> handle)
```

Looks up a handle by key without changing its reference count.

### TryGetInfo(AssetHandle&lt;T>, out AssetRecordInfo)

```csharp
public bool TryGetInfo(AssetHandle<T> handle, out AssetRecordInfo info)
```

Returns diagnostic metadata for a valid handle.

### Reload(string, Func&lt;string, T>)

```csharp
public bool Reload(string key, Func<string, T> loader)
```

Hot-reloads an existing asset in place, keeping all live handles valid, incrementing [`AssetCache.GetVersion`](/reference/smoke-assets/assetcache-1/), and disposing the previous instance if it implements `IDisposable`.

### TryReloadIfModified(string, string, Func&lt;string, T>)

```csharp
public bool TryReloadIfModified(string key, string filePath, Func<string, T> loader)
```

Checks whether the backing file at `filePath` changed since the last load and reloads in place if so.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`AssetLoadState`](/reference/smoke-assets/assetloadstate/), [`AssetRecordInfo`](/reference/smoke-assets/assetrecordinfo/)
