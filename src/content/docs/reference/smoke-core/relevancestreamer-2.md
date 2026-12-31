---
title: "RelevanceStreamer<TKey, TResource>"
description: "Asynchronously loads and retires keyed disposable resources for a changing set of relevant keys."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/RelevanceStreamer.cs)

Asynchronously loads and retires keyed disposable resources for a changing set of relevant keys.

```csharp
public sealed class RelevanceStreamer<TKey, TResource> : IAsyncDisposable where TKey : notnull where TResource : class, IDisposable
```

A single logical caller controls relevance and borrows loaded resources until their key is removed or the streamer is disposed. Each load must return a fresh lease. Cancellation is advisory and leases must support disposal on the thread that finishes retiring a load.

## Constructors

```csharp
public RelevanceStreamer(Func<TKey, CancellationToken, Task<TResource>> load, IEqualityComparer<TKey>? comparer = null)
```

## Methods

### SetRelevant(ReadOnlySpan&lt;TKey>)

```csharp
public void SetRelevant(ReadOnlySpan<TKey> keys)
```

Starts newly relevant loads, retries failed loads, and retires irrelevant loads.

### GetLoaded(TKey)

```csharp
public TResource? GetLoaded(TKey key)
```

Returns the current load's resource when ready, for use while the key stays relevant.

### WhenIdleAsync()

```csharp
public Task WhenIdleAsync()
```

Waits for loads and retirements outstanding at the call, and reports current load and cleanup failures.

Signatures without a description:

```csharp
public ValueTask DisposeAsync()
```
