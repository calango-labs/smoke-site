---
title: "ContextualTraversalPlanner"
description: "Pure-navigation contextual route planner that combines walkable NavMeshQuery segments with directional, capability-gated ContextualTraversalLink connections."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/ContextualTraversal.cs)

Pure-navigation contextual route planner that combines walkable [`NavMeshQuery`](/reference/smoke-navigation/navmeshquery/) segments with directional, capability-gated [`ContextualTraversalLink`](/reference/smoke-navigation/contextualtraversallink/) connections. Gameplay actions, reservations, and state machines stay in the consumer.

```csharp
public sealed class ContextualTraversalPlanner
```

## Constructors

```csharp
public ContextualTraversalPlanner()
```

## Properties

```csharp
public ulong TopologyVersion { get; }
public int ActiveLinkCount { get; }
public int TotalQueriesIssued { get; }
```

## Methods

### NotifyTileUnloaded(int)

```csharp
public void NotifyTileUnloaded(int tileKey)
```

Marks a streamed tile as unloaded, invalidating all links owned by `tileKey`.

### NotifyTileLoaded(int)

```csharp
public void NotifyTileLoaded(int tileKey)
```

Marks a previously unloaded tile as loaded again, restoring its links.

### PlanRoute(NavMeshQuery, Vector3, Vector3, Vector3, ulong, ref ContextualReplanBudget, Func&lt;ContextualTraversalLink, float>?, in NavMeshFilterConfig?)

```csharp
public ContextualRoutePlan PlanRoute(NavMeshQuery navQuery, Vector3 start, Vector3 goal, Vector3 queryHalfExtents, ulong agentCapabilities, ref ContextualReplanBudget replanBudget, Func<ContextualTraversalLink, float>? evaluateDynamicCost = null, in NavMeshFilterConfig? filter = null)
```

Plans a shortest route from `start` to `goal` using `navQuery` for walkable legs and registered directional links for contextual actions.

### PlanRoute(Vector3, Vector3, ulong, ref ContextualReplanBudget, Func&lt;Vector3, Vector3, float>, Func&lt;ContextualTraversalLink, float>?)

```csharp
public ContextualRoutePlan PlanRoute(Vector3 start, Vector3 goal, ulong agentCapabilities, ref ContextualReplanBudget replanBudget, Func<Vector3, Vector3, float> measureWalkCost, Func<ContextualTraversalLink, float>? evaluateDynamicCost = null)
```

Plans a shortest route using a caller-supplied walkable leg evaluator (returns negative cost when two points are not directly walkable). Useful for deterministic synthetic/tiled tests.

### ValidatePlan(ContextualRoutePlan, ulong, Func&lt;ContextualTraversalLink, bool>?, NavMeshQuery?, Vector3, in NavMeshFilterConfig?)

```csharp
public ContextualPlanInvalidationReason ValidatePlan(ContextualRoutePlan plan, ulong agentCapabilities, Func<ContextualTraversalLink, bool>? isDynamicallyAvailable = null, NavMeshQuery? navQuery = null, Vector3 queryHalfExtents = default, in NavMeshFilterConfig? filter = null)
```

Validates that every contextual link in `plan` is still active, loaded, available, and compatible.

Signatures without a description:

```csharp
public ContextualLinkId AddLink(Vector3 start, Vector3 end, bool bidirectional, float traversalCost, ulong requiredCapabilities = 0, int actionTag = 0, int tileKey = 0, bool isAvailable = true)
public bool RemoveLink(ContextualLinkId id)
public bool SetLinkAvailability(ContextualLinkId id, bool isAvailable)
public bool SetLinkCost(ContextualLinkId id, float traversalCost)
```

## Related types

[`ContextualLinkId`](/reference/smoke-navigation/contextuallinkid/), [`ContextualPlanInvalidationReason`](/reference/smoke-navigation/contextualplaninvalidationreason/), [`ContextualReplanBudget`](/reference/smoke-navigation/contextualreplanbudget/), [`ContextualRoutePlan`](/reference/smoke-navigation/contextualrouteplan/), [`ContextualTraversalLink`](/reference/smoke-navigation/contextualtraversallink/), [`NavMeshFilterConfig`](/reference/smoke-navigation/navmeshfilterconfig/), [`NavMeshQuery`](/reference/smoke-navigation/navmeshquery/)
