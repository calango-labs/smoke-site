---
title: "RegionFlowField"
description: "Multi-source flow for a uniform, unobstructed region grid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/RegionFlowField.cs)

Multi-source flow for a uniform, unobstructed region grid. Each step crosses one shared edge.

```csharp
public sealed class RegionFlowField
```

## Constructors

```csharp
public RegionFlowField(NavigationGrid grid)
```

## Methods

### AddDestination(int, int)

```csharp
public void AddDestination(int destination, int radius)
```

Influence is bounded on both axes. Equal distances keep the first registered destination.

Signatures without a description:

```csharp
public void Clear()
public bool TryGetStep(int origin, out int next)
```

## Related types

[`NavigationGrid`](/reference/smoke-navigation/navigationgrid/)
