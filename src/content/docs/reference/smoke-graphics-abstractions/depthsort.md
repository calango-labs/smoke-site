---
title: "DepthSort"
description: "Allocation-free sorting helpers for front-to-back opaque draw ordering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/DepthSort.cs)

Allocation-free sorting helpers for front-to-back opaque draw ordering.

```csharp
public static class DepthSort
```

## Methods

### SortAscending&lt;T>(Span&lt;float>, Span&lt;T>)

```csharp
public static void SortAscending<T>(Span<float> keys, Span<T> values)
```

Sorts `keys` and `values` in ascending key order without allocating on the heap.
