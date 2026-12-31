---
title: "NavigationAgent"
description: "An agent walking a baked route one cost unit per tick, so at most one neighboring surface per tick."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavigationAgent.cs)

An agent walking a baked route one cost unit per tick, so at most one neighboring surface per tick.

```csharp
public sealed class NavigationAgent
```

The route, its planned leg costs, the current leg, progress along it and an optional anchor are canonical. A detailed cell exists only while the region's tile is resident, and is derived from the same layout and overlay the leg cost was baked from: it is the last surface of the leg's path whose cost from the leg start does not exceed the progress. A climbing agent therefore stays on its surface until the move's full cost has elapsed.

Obstacle changes take effect at [`NavigationAgent.Refresh`](/reference/smoke-navigation/navigationagent/), which [`NavigationAgent.Advance`](/reference/smoke-navigation/navigationagent/) calls first. The agent never jumps: when the overlay of its region changed while it is mid-leg, it first anchors the leg at the surface where it stands, resolved from the baked base layout and the overlay its leg was walked under, which the agent keeps (64 bytes). The anchored leg continues from that surface and restarts a move it had partly climbed. Then, when a remaining leg's cost differs from its planned cost, or the goal was unreachable, the agent replans deterministically: at a node it replans from that node; mid-leg on an unchanged leg it finishes the leg and replans from the leg's end; at an anchor it replans from the anchor surface, entering the graph at the region node with the cheapest total route. A boundary crossing is a single move that may climb; when its cost changes, the agent restarts it at its start node, where it stands, and replans from there. Without a route it reports [`NavigationAgentStatus.Unreachable`](/reference/smoke-navigation/navigationagentstatus/) and waits where it stands.

## Constructors

### NavigationAgent(TiledNavigation, int, int, int)

```csharp
public NavigationAgent(TiledNavigation navigation, int id, int fromNode, int toNode)
```

Plans a route. An unreachable goal is reported through [`NavigationAgent.Status`](/reference/smoke-navigation/navigationagent/).

## Properties

### Id

```csharp
public int Id { get; }
```

The caller's identifier of the agent, kept in its captured state.

### Goal

```csharp
public int Goal { get; }
```

The goal node.

### Route

```csharp
public ReadOnlySpan<int> Route { get; }
```

The nodes of the planned route, from the start or the last replan.

### Leg

```csharp
public int Leg { get; }
```

The index in [`NavigationAgent.Route`](/reference/smoke-navigation/navigationagent/) of the node the current leg starts from.

### Progress

```csharp
public int Progress { get; }
```

The cost units spent on the current leg.

### Anchor

```csharp
public NavigationCell? Anchor { get; }
```

The surface the current leg starts from when an obstacle change interrupted it, else `null`.

### TotalCost

```csharp
public int TotalCost { get; }
```

The planned cost of the current route from its first node, or from the anchor.

### LegCost

```csharp
public int LegCost { get; }
```

The planned cost of the current leg.

### Status

```csharp
public NavigationAgentStatus Status { get; }
```

Whether the agent is walking, has arrived or has no route to its goal.

### HasArrived

```csharp
public bool HasArrived { get; }
```

Whether the agent reached its goal.

### RegionId

```csharp
public int RegionId { get; }
```

The region that contains the agent's current surface. A crossing agent stays in the region it leaves until the move completes.

### Replans

```csharp
public int Replans { get; }
```

Counts route searches made after navigation or goal changes.

### Anchors

```csharp
public int Anchors { get; }
```

Counts legs anchored where the agent stood because an obstacle change touched its region mid-leg.

## Methods

### Restore(TiledNavigation, NavigationAgentState)

```csharp
public static NavigationAgent Restore(TiledNavigation navigation, NavigationAgentState state)
```

Restores canonical progress after validating it against the baked graph structure.

Restore the navigation's obstacles first. Planned costs that differ from the current graph trigger a replan at the next refresh. Validation only reads the baked structure, so a shared bake may validate on several threads.

### Validate(TiledNavigation, NavigationAgentState)

```csharp
public static void Validate(TiledNavigation navigation, NavigationAgentState state)
```

Checks a state against the baked graph structure without restoring an agent.

- Throws `ArgumentException`: The state has invalid progress or a route outside the baked graph.

### Capture()

```csharp
public NavigationAgentState Capture()
```

Copies the canonical state. When an overlay change in the agent's region is still pending and the agent is mid-leg, the copy is already anchored where the agent stands, exactly as its next refresh would anchor it.

### Advance()

```csharp
public void Advance()
```

Applies obstacle changes, then advances one cost unit along the route. Arrival is final.

### Refresh()

```csharp
public void Refresh()
```

Anchors an interrupted leg, then replans when an obstacle change altered a remaining leg or may have opened a route to an unreachable goal.

### GetCanonicalCell()

```csharp
public NavigationCell GetCanonicalCell()
```

Finds the occupied surface from the baked layout, without loading a tile.

### GetSightPose()

```csharp
public (NavigationCell Cell, Vector2 Facing) GetSightPose()
```

The occupied cell and the next cell on the canonical route, without borrowing a streamed tile.

### Retarget(int, NavigationCell)

```csharp
public void Retarget(int goal, NavigationCell current)
```

Changes the goal and starts the new route at the occupied surface without moving this tick.

### GetDetailedCell(NavigationTile)

```csharp
public NavigationCell GetDetailedCell(NavigationTile tile)
```

Resolves the current surface from the resident tile of [`NavigationAgent.RegionId`](/reference/smoke-navigation/navigationagent/) and the navigation's obstacle overlay. Passing a different tile lease, or an overlay change in the region, recomputes the leg path, which must reproduce the planned leg cost.

### GetDetailedPosition(NavigationTile)

```csharp
public Vector3 GetDetailedPosition(NavigationTile tile)
```

The world position of the current surface, in world cell units with Y up, from the resident tile of [`NavigationAgent.RegionId`](/reference/smoke-navigation/navigationagent/). See [`NavigationTile.GetWorldPosition`](/reference/smoke-navigation/navigationtile/) for the frame.

## Related types

[`NavigationAgentState`](/reference/smoke-navigation/navigationagentstate/), [`NavigationAgentStatus`](/reference/smoke-navigation/navigationagentstatus/), [`NavigationCell`](/reference/smoke-navigation/navigationcell/), [`NavigationTile`](/reference/smoke-navigation/navigationtile/), [`TiledNavigation`](/reference/smoke-navigation/tilednavigation/)
