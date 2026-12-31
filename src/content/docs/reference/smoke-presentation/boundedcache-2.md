---
title: "BoundedCache<TKey, TValue>"
description: "Fixed-capacity, least-recently-used storage for a small set of presentation resources."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Presentation`](/reference/smoke-presentation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Presentation/BoundedCache.cs)

Fixed-capacity, least-recently-used storage for a small set of presentation resources.

```csharp
public sealed class BoundedCache<TKey, TValue> where TKey : struct, IEquatable<TKey>
```

The owner supplies a removal callback for renderer-thread retirement. Keys and values are never boxed.

## Constructors

```csharp
public BoundedCache(int capacity, Action<TValue>? onRemoved = null)
```

## Methods

```csharp
public bool TryGet(TKey key, out TValue value)
public void Set(TKey key, TValue value)
public void Clear()
```
