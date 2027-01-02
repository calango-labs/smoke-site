---
title: "NavigationRouteInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record NavigationRouteInspection : IEquatable<NavigationRouteInspection>
```

## Constructors

```csharp
public NavigationRouteInspection(string Id, NavigationInspectionStatus Status, string? UnavailableReason, NavMeshPathStatus? PlanStatus, NavMeshPathFlags PlanFlags, Vector3 Origin, Vector3 Target, float ProjectionTolerance, Vector3? ProjectedOrigin, Vector3? ProjectedTarget, int WaypointCount, int MaxWaypoints, int VisitedNodes, float? WaypointPathLengthMeters)
```

## Properties

### OriginDeviation

```csharp
public float? OriginDeviation { get; }
```

Euclidean distance between [`NavigationRouteInspection.Origin`](/reference/smoke-inspection/navigationrouteinspection/) and [`NavigationRouteInspection.ProjectedOrigin`](/reference/smoke-inspection/navigationrouteinspection/), when projected.

### TargetDeviation

```csharp
public float? TargetDeviation { get; }
```

Euclidean distance between [`NavigationRouteInspection.Target`](/reference/smoke-inspection/navigationrouteinspection/) and [`NavigationRouteInspection.ProjectedTarget`](/reference/smoke-inspection/navigationrouteinspection/), when projected.

### IsComplete

```csharp
public bool IsComplete { get; }
```

True when the route satisfies both the navigation contract and the caller's projection tolerance.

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

### IsResourceLimited

```csharp
public bool IsResourceLimited { get; }
```

True when the query terminated due to an iteration or buffer limit rather than proven unreachability.

### CompletePathLengthMeters

```csharp
public float? CompletePathLengthMeters { get; }
```

Total path length in metres when [`NavigationRouteInspection.IsComplete`](/reference/smoke-inspection/navigationrouteinspection/) is true; otherwise `null`.

### PartialPrefixLengthMeters

```csharp
public float? PartialPrefixLengthMeters { get; }
```

Prefix length in metres when waypoints were produced for a non-complete route; otherwise `null`.

### IncompletenessReason

```csharp
public string? IncompletenessReason { get; }
```

Machine-readable reason explaining why the route is not complete, or `null` when complete.

Signatures without a description:

```csharp
public string Id { get; init; }
public NavigationInspectionStatus Status { get; init; }
public string? UnavailableReason { get; init; }
public NavMeshPathStatus? PlanStatus { get; init; }
public NavMeshPathFlags PlanFlags { get; init; }
public Vector3 Origin { get; init; }
public Vector3 Target { get; init; }
public float ProjectionTolerance { get; init; }
public Vector3? ProjectedOrigin { get; init; }
public Vector3? ProjectedTarget { get; init; }
public int WaypointCount { get; init; }
public int MaxWaypoints { get; init; }
public int VisitedNodes { get; init; }
public float? WaypointPathLengthMeters { get; init; }
```

## Operators

```csharp
public static bool operator !=(NavigationRouteInspection? left, NavigationRouteInspection? right)
public static bool operator ==(NavigationRouteInspection? left, NavigationRouteInspection? right)
```

## Related types

[`NavigationInspectionStatus`](/reference/smoke-inspection/navigationinspectionstatus/), [`NavMeshPathFlags`](/reference/smoke-navigation/navmeshpathflags/), [`NavMeshPathStatus`](/reference/smoke-navigation/navmeshpathstatus/)
