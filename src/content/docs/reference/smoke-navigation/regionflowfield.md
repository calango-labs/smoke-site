---
title: "RegionFlowField"
description: "Multi-source flow for a uniform, unobstructed region grid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/RegionFlowField.cs)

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
