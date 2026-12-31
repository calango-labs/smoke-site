---
title: "VehicleRoutePlanner"
description: "Directed A* route planner operating on a VehicleRouteGraph without any dependency on physical vehicle instances."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/VehicleRouteGraph.cs)

Directed A\* route planner operating on a [`VehicleRouteGraph`](/reference/smoke-navigation/vehicleroutegraph/) without any dependency on physical vehicle instances. Enforces one-way directionality, lane width, segment curvature, junction turning-radius feasibility, dynamic blockages, and region residency.

```csharp
public sealed class VehicleRoutePlanner
```

## Constructors

```csharp
public VehicleRoutePlanner()
```

## Methods

### PlanRoute(VehicleRouteGraph, int, int, in VehicleNavigationProfile, Vector3?)

```csharp
public VehicleRoutePlan PlanRoute(VehicleRouteGraph graph, int startNodeId, int goalNodeId, in VehicleNavigationProfile profile, Vector3? initialForward = null)
```

Plans a directed route from `startNodeId` to `goalNodeId` respecting `profile`.

## Related types

[`VehicleNavigationProfile`](/reference/smoke-navigation/vehiclenavigationprofile/), [`VehicleRouteGraph`](/reference/smoke-navigation/vehicleroutegraph/), [`VehicleRoutePlan`](/reference/smoke-navigation/vehiclerouteplan/)
