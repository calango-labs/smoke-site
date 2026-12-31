---
title: "GraphRouteSearch"
description: "Shortest paths over a fixed directed graph with caller-supplied edge costs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/GraphRouteSearch.cs)

Shortest paths over a fixed directed graph with caller-supplied edge costs. Negative costs close an edge.

```csharp
public sealed class GraphRouteSearch
```

One logical owner supplies start nodes, then calls [`GraphRouteSearch.Find`](/reference/smoke-navigation/graphroutesearch/). Equal-cost candidates are settled in node order.

## Constructors

```csharp
public GraphRouteSearch(ReadOnlySpan<int> offsets, ReadOnlySpan<int> targets)
```

## Methods

```csharp
public void Reset()
public void AddStart(int node, int cost = 0)
public int[]? Find(int goal, ReadOnlySpan<int> edgeCosts, out int initialCost)
```
