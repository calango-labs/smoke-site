---
title: "HeightfieldScratch"
description: "Reusable search scratch buffers for one logical caller (zero steady-state allocations)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/HeightfieldSearch.cs)

Reusable search scratch buffers for one logical caller (zero steady-state allocations).

```csharp
public sealed class HeightfieldScratch
```

## Constructors

```csharp
public HeightfieldScratch()
```

## Fields

```csharp
public const int BucketCount = 4
public const int BucketCapacity = 2048
```

## Properties

```csharp
public int[] Costs { get; }
public int[] Parents { get; }
public PriorityQueue<int, int> Open { get; }
public int[] Buckets { get; }
public List<NavigationCell> Path { get; }
public List<int> PathCosts { get; }
```

## Related types

[`NavigationCell`](/reference/smoke-navigation/navigationcell/)
