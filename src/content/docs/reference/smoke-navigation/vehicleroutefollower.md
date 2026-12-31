---
title: "VehicleRouteFollower"
description: "Decoupled local route follower that tracks a VehicleRoutePlan using pure-pursuit steering, curvature-aware speed limiting, safe braking for dynamic blockages or unloaded regions, and bounded automatic replanning."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/VehicleRouteFollower.cs)

Decoupled local route follower that tracks a [`VehicleRoutePlan`](/reference/smoke-navigation/vehiclerouteplan/) using pure-pursuit steering, curvature-aware speed limiting, safe braking for dynamic blockages or unloaded regions, and bounded automatic replanning.

```csharp
public sealed class VehicleRouteFollower
```

This controller has zero dependency on `Smoke.Physics` or `VehicleController`; callers may drive a kinematic model directly or forward [`VehicleFollowCommand`](/reference/smoke-navigation/vehiclefollowcommand/) to a physical vehicle controller.

## Constructors

```csharp
public VehicleRouteFollower(VehicleRoutePlanner? planner = null)
```

## Properties

```csharp
public VehicleRoutePlan? ActivePlan { get; }
public int ActiveSegmentIndex { get; }
public int ReplanAttemptsUsed { get; }
```

## Methods

### SetPlan(VehicleRoutePlan, int)

```csharp
public void SetPlan(VehicleRoutePlan plan, int goalNodeId)
```

Assigns a new route plan to follow and resets the replan counter.

### Clear()

```csharp
public void Clear()
```

Clears the active route.

### ComputeCommand(VehicleRouteGraph, in VehicleNavigationProfile, Vector3, Vector3, float, float, float?)

```csharp
public VehicleFollowCommand ComputeCommand(VehicleRouteGraph graph, in VehicleNavigationProfile profile, Vector3 position, Vector3 forward, float currentSpeedMetersPerSecond, float arrivalRadiusMeters = 1.5, float? dynamicObstacleDistanceMeters = null)
```

Computes the next local steering/speed command given the vehicle's current pose and speed. Automatically detects blocked or unloaded segments ahead and executes bounded replanning or commands a safe stop.

## Related types

[`VehicleFollowCommand`](/reference/smoke-navigation/vehiclefollowcommand/), [`VehicleNavigationProfile`](/reference/smoke-navigation/vehiclenavigationprofile/), [`VehicleRouteGraph`](/reference/smoke-navigation/vehicleroutegraph/), [`VehicleRoutePlan`](/reference/smoke-navigation/vehiclerouteplan/), [`VehicleRoutePlanner`](/reference/smoke-navigation/vehiclerouteplanner/)
