---
title: "DepthSort"
description: "Allocation-free sorting helpers for draw ordering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/DepthSort.cs)

Allocation-free sorting helpers for draw ordering.

```csharp
public static class DepthSort
```

## Methods

### SortAscending&lt;T>(Span&lt;float>, Span&lt;T>)

```csharp
public static void SortAscending<T>(Span<float> keys, Span<T> values)
```

Sorts `keys` and `values` in ascending key order without allocating on the heap.

### SortDescending&lt;T>(Span&lt;float>, Span&lt;T>)

```csharp
public static void SortDescending<T>(Span<float> keys, Span<T> values)
```

Sorts `keys` and `values` in descending key order without allocating on the heap.
