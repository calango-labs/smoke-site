---
title: "NavigationAgentState"
description: "Canonical route progress, independent of navigation tile residency."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavigationAgent.cs)

Canonical route progress, independent of navigation tile residency. [`NavigationAgentState.LegCosts`](/reference/smoke-navigation/navigationagentstate/) holds the cost of each route leg when it was planned, so a restored agent detects the same obstacle changes as the original.

```csharp
public sealed record NavigationAgentState : IEquatable<NavigationAgentState>
```

[`NavigationAgentState.Progress`](/reference/smoke-navigation/navigationagentstate/) is measured in cost units, one per tick, so a move that climbs or descends takes `1 + |Δh|` ticks. [`NavigationAgentState.Anchor`](/reference/smoke-navigation/navigationagentstate/) is set when an obstacle change interrupted the current leg: the leg then starts at the anchor surface, where the agent stood, instead of at node `Route[Leg]`, and its cost is measured from the anchor. An anchored agent with no further leg is stopped at the anchor. Route nodes and the anchor include the surface level, so the state locates the agent in three dimensions.

## Constructors

### NavigationAgentState(int, int, int\[\], int\[\], int, int, NavigationCell?)

```csharp
public NavigationAgentState(int Id, int Goal, int[] Route, int[] LegCosts, int Leg, int Progress, NavigationCell? Anchor = null)
```

Canonical route progress, independent of navigation tile residency. [`NavigationAgentState.LegCosts`](/reference/smoke-navigation/navigationagentstate/) holds the cost of each route leg when it was planned, so a restored agent detects the same obstacle changes as the original.

[`NavigationAgentState.Progress`](/reference/smoke-navigation/navigationagentstate/) is measured in cost units, one per tick, so a move that climbs or descends takes `1 + |Δh|` ticks. [`NavigationAgentState.Anchor`](/reference/smoke-navigation/navigationagentstate/) is set when an obstacle change interrupted the current leg: the leg then starts at the anchor surface, where the agent stood, instead of at node `Route[Leg]`, and its cost is measured from the anchor. An anchored agent with no further leg is stopped at the anchor. Route nodes and the anchor include the surface level, so the state locates the agent in three dimensions.

## Properties

```csharp
public int Id { get; init; }
public int Goal { get; init; }
public int[] Route { get; init; }
public int[] LegCosts { get; init; }
public int Leg { get; init; }
public int Progress { get; init; }
public NavigationCell? Anchor { get; init; }
```

## Operators

```csharp
public static bool operator !=(NavigationAgentState? left, NavigationAgentState? right)
public static bool operator ==(NavigationAgentState? left, NavigationAgentState? right)
```

## Related types

[`NavigationCell`](/reference/smoke-navigation/navigationcell/)
