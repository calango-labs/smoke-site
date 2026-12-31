---
title: "NavMeshPathResult"
description: "Self-contained, value-type outcome of NavMeshQuery.PlanPath describing what the backend observed without retaining references to the query workspace."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshPathResult.cs)

Self-contained, value-type outcome of [`NavMeshQuery.PlanPath`](/reference/smoke-navigation/navmeshquery/) describing what the backend observed without retaining references to the query workspace.

```csharp
public readonly struct NavMeshPathResult : IEquatable<NavMeshPathResult>
```

[`NavMeshPathResult.ProjectedStart`](/reference/smoke-navigation/navmeshpathresult/) and [`NavMeshPathResult.ProjectedGoal`](/reference/smoke-navigation/navmeshpathresult/) report the nearest walkable polygon points found within the query's half-extents and filter, when projection ran and succeeded. A valid projection does not guarantee that the requested point lies within a game's Euclidean tolerance; callers enforce their own tolerance.

Compatibility with [`NavMeshQuery.FindPath`](/reference/smoke-navigation/navmeshquery/): `FindPath` returns [`NavMeshPathResult.Count`](/reference/smoke-navigation/navmeshpathresult/) and sets `isPartial` to [`NavMeshPathResult.IsPartial`](/reference/smoke-navigation/navmeshpathresult/). Zero-waypoint failures ([`NavMeshPathStatus.EmptyWorld`](/reference/smoke-navigation/navmeshpathstatus/), [`NavMeshPathStatus.DestinationEmpty`](/reference/smoke-navigation/navmeshpathstatus/), [`NavMeshPathStatus.StartProjectionFailed`](/reference/smoke-navigation/navmeshpathstatus/), [`NavMeshPathStatus.GoalProjectionFailed`](/reference/smoke-navigation/navmeshpathstatus/), and [`NavMeshPathStatus.NoPath`](/reference/smoke-navigation/navmeshpathstatus/)) return `0` with `isPartial == false`; truncated prefixes return [`NavMeshPathResult.Count`](/reference/smoke-navigation/navmeshpathresult/) with `isPartial == true`.

## Constructors

### NavMeshPathResult(NavMeshPathStatus, NavMeshPathFlags, int, int, Vector3?, Vector3?)

```csharp
public NavMeshPathResult(NavMeshPathStatus Status, NavMeshPathFlags Flags, int Count, int VisitedNodes, Vector3? ProjectedStart, Vector3? ProjectedGoal)
```

Self-contained, value-type outcome of [`NavMeshQuery.PlanPath`](/reference/smoke-navigation/navmeshquery/) describing what the backend observed without retaining references to the query workspace.

[`NavMeshPathResult.ProjectedStart`](/reference/smoke-navigation/navmeshpathresult/) and [`NavMeshPathResult.ProjectedGoal`](/reference/smoke-navigation/navmeshpathresult/) report the nearest walkable polygon points found within the query's half-extents and filter, when projection ran and succeeded. A valid projection does not guarantee that the requested point lies within a game's Euclidean tolerance; callers enforce their own tolerance.

Compatibility with [`NavMeshQuery.FindPath`](/reference/smoke-navigation/navmeshquery/): `FindPath` returns [`NavMeshPathResult.Count`](/reference/smoke-navigation/navmeshpathresult/) and sets `isPartial` to [`NavMeshPathResult.IsPartial`](/reference/smoke-navigation/navmeshpathresult/). Zero-waypoint failures ([`NavMeshPathStatus.EmptyWorld`](/reference/smoke-navigation/navmeshpathstatus/), [`NavMeshPathStatus.DestinationEmpty`](/reference/smoke-navigation/navmeshpathstatus/), [`NavMeshPathStatus.StartProjectionFailed`](/reference/smoke-navigation/navmeshpathstatus/), [`NavMeshPathStatus.GoalProjectionFailed`](/reference/smoke-navigation/navmeshpathstatus/), and [`NavMeshPathStatus.NoPath`](/reference/smoke-navigation/navmeshpathstatus/)) return `0` with `isPartial == false`; truncated prefixes return [`NavMeshPathResult.Count`](/reference/smoke-navigation/navmeshpathresult/) with `isPartial == true`.

## Properties

### HasPath

```csharp
public bool HasPath { get; }
```

True when at least one usable waypoint was written to the destination span.

### IsComplete

```csharp
public bool IsComplete { get; }
```

True when the corridor reached the projected goal polygon and the written waypoints include its terminal point.

### IsPartial

```csharp
public bool IsPartial { get; }
```

True when a usable prefix was written but the delivered path does not completely reach the projected goal.

### ReachedGoalPolygon

```csharp
public bool ReachedGoalPolygon { get; }
```

True when the polygon corridor reached the projected goal polygon.

### ContainsTerminalPoint

```csharp
public bool ContainsTerminalPoint { get; }
```

True when the last written waypoint is the terminal point of the planned corridor.

### IsCorridorPartial

```csharp
public bool IsCorridorPartial { get; }
```

True when the polygon corridor stopped before the projected goal polygon.

### IterationBudgetExhausted

```csharp
public bool IterationBudgetExhausted { get; }
```

True when the search stopped because [`NavMeshQuery.MaxSearchNodes`](/reference/smoke-navigation/navmeshquery/) was reached.

### CorridorTruncated

```csharp
public bool CorridorTruncated { get; }
```

True when the internal polygon corridor buffer truncated the corridor.

### DestinationBufferTooSmall

```csharp
public bool DestinationBufferTooSmall { get; }
```

True when the caller's destination span was too small to receive the terminal waypoint.

### InternalBufferTooSmall

```csharp
public bool InternalBufferTooSmall { get; }
```

True when the query's internal straight-path buffer limit was reached before the terminal waypoint.

Signatures without a description:

```csharp
public NavMeshPathStatus Status { get; init; }
public NavMeshPathFlags Flags { get; init; }
public int Count { get; init; }
public int VisitedNodes { get; init; }
public Vector3? ProjectedStart { get; init; }
public Vector3? ProjectedGoal { get; init; }
```

## Operators

```csharp
public static bool operator !=(NavMeshPathResult left, NavMeshPathResult right)
public static bool operator ==(NavMeshPathResult left, NavMeshPathResult right)
```

## Related types

[`NavMeshPathFlags`](/reference/smoke-navigation/navmeshpathflags/), [`NavMeshPathStatus`](/reference/smoke-navigation/navmeshpathstatus/)
