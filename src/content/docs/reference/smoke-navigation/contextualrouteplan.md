---
title: "ContextualRoutePlan"
description: "Planned route consisting of walk and contextual action segments with topology version tracking."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/ContextualTraversal.cs)

Planned route consisting of walk and contextual action segments with topology version tracking.

```csharp
public sealed class ContextualRoutePlan
```

## Constructors

```csharp
public ContextualRoutePlan(ContextualRouteStatus status, ulong topologyVersion, TraversalRouteSegment[] segments, float totalCost)
```

## Properties

```csharp
public ContextualRouteStatus Status { get; }
public ulong TopologyVersion { get; }
public TraversalRouteSegment[] Segments { get; }
public float TotalCost { get; }
public bool IsValid { get; }
```

## Related types

[`ContextualRouteStatus`](/reference/smoke-navigation/contextualroutestatus/), [`TraversalRouteSegment`](/reference/smoke-navigation/traversalroutesegment/)
