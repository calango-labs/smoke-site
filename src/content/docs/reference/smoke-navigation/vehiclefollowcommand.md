---
title: "VehicleFollowCommand"
description: "Normalized steering, throttle, and braking command emitted by VehicleRouteFollower."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/VehicleRouteFollower.cs)

Normalized steering, throttle, and braking command emitted by [`VehicleRouteFollower`](/reference/smoke-navigation/vehicleroutefollower/).

```csharp
public readonly struct VehicleFollowCommand : IEquatable<VehicleFollowCommand>
```

## Constructors

### VehicleFollowCommand(float, float, float, float, VehicleFollowState, int, int)

```csharp
public VehicleFollowCommand(float Steer, float Throttle, float Brake, float TargetSpeedMetersPerSecond, VehicleFollowState State, int ActiveSegmentIndex, int ReplanAttemptsUsed)
```

Normalized steering, throttle, and braking command emitted by [`VehicleRouteFollower`](/reference/smoke-navigation/vehicleroutefollower/).

## Properties

```csharp
public float Steer { get; init; }
public float Throttle { get; init; }
public float Brake { get; init; }
public float TargetSpeedMetersPerSecond { get; init; }
public VehicleFollowState State { get; init; }
public int ActiveSegmentIndex { get; init; }
public int ReplanAttemptsUsed { get; init; }
```

## Operators

```csharp
public static bool operator !=(VehicleFollowCommand left, VehicleFollowCommand right)
public static bool operator ==(VehicleFollowCommand left, VehicleFollowCommand right)
```

## Related types

[`VehicleFollowState`](/reference/smoke-navigation/vehiclefollowstate/)
