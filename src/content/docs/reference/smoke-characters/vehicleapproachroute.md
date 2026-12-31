---
title: "VehicleApproachRoute"
description: "Plans the walk to a spot beside a vehicle in its chassis frame (centre at the origin, box half extents on X and Z): the shortest route that keeps clear of the body, through the corners of a clearance box around it when the straight line would cross the vehicle."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/VehicleApproachRoute.cs)

Plans the walk to a spot beside a vehicle in its chassis frame (centre at the origin, box half extents on X and Z): the shortest route that keeps clear of the body, through the corners of a clearance box around it when the straight line would cross the vehicle. Obstacles beside the vehicle (walls, fences) come in as blocked legs between the route's candidate points ([`VehicleApproachRoute.Nodes`](/reference/smoke-characters/vehicleapproachroute/)), which the caller tests against the world.

```csharp
public static class VehicleApproachRoute
```

## Fields

### BodyClearanceMeters

```csharp
public const float BodyClearanceMeters = 0.2
```

The route may not pass closer than this to the body.

### CornerClearanceMeters

```csharp
public const float CornerClearanceMeters = 0.6
```

How far outside the body the route turns the corners.

### NodeCount

```csharp
public const int NodeCount = 6
```

Candidate points of a route: the start, the target and the four corners round the vehicle.

## Methods

### Nodes(Vector2, Vector2, Vector2, Span&lt;Vector2>)

```csharp
public static void Nodes(Vector2 start, Vector2 target, Vector2 halfExtents, Span<Vector2> nodes)
```

Writes the candidate points (start, target, then the corners) into `nodes`.

### LegBit(int, int)

```csharp
public static ulong LegBit(int a, int b)
```

Bit of the leg between candidate points `a` and `b` in a blocked-leg mask.

### LegCrossesBody(ReadOnlySpan&lt;Vector2>, int, int, Vector2)

```csharp
public static bool LegCrossesBody(ReadOnlySpan<Vector2> nodes, int a, int b, Vector2 halfExtents)
```

Whether the leg between candidate points `a` and `b` would cross the vehicle itself.

### Plan(Vector2, Vector2, Vector2, Span&lt;Vector2>, ulong)

```csharp
public static int Plan(Vector2 start, Vector2 target, Vector2 halfExtents, Span<Vector2> route, ulong blockedLegs = 0)
```

Writes the route from `start` to `target` into `route` (2 to 4 points, chassis frame XZ) and returns the point count, avoiding the legs set in `blockedLegs` ([`VehicleApproachRoute.LegBit`](/reference/smoke-characters/vehicleapproachroute/)). Returns 0 when obstacles leave no way round.

### CrossesBox(Vector2, Vector2, Vector2)

```csharp
public static bool CrossesBox(Vector2 a, Vector2 b, Vector2 halfExtents)
```

Whether segment `a`–`b` enters the box centred at the origin.
