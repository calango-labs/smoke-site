---
title: "AssetPrefetchQueue"
description: "Warms deduplicated assets across a bounded pool of background workers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AssetPrefetchQueue.cs)

Warms deduplicated assets across a bounded pool of background workers.

```csharp
public sealed class AssetPrefetchQueue : IDisposable
```

## Constructors

### AssetPrefetchQueue(IEqualityComparer&lt;string>, Action&lt;string>, int)

```csharp
public AssetPrefetchQueue(IEqualityComparer<string> comparer, Action<string> load, int maxWorkers = 0)
```

Warms deduplicated assets across a bounded pool of background workers.

## Properties

```csharp
public int MaxWorkers { get; }
```

## Methods

### CancelPending()

```csharp
public int CancelPending()
```

Discards queued requests and returns their count. A worker that has taken a key retains it until loading completes. Discarded keys can be scheduled again in a new priority order.

Signatures without a description:

```csharp
public bool Schedule(string key)
public void Start()
public void Dispose()
```
