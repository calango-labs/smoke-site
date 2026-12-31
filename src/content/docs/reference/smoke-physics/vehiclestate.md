---
title: "VehicleState"
description: "Snapshot of the vehicle chassis and its wheels after a physics step (unused slots stay default)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/VehicleSettings.cs)

Snapshot of the vehicle chassis and its wheels after a physics step (unused slots stay default).

```csharp
public readonly struct VehicleState
```

## Constructors

```csharp
public VehicleState(Vector3 position, Quaternion orientation, Vector3 linearVelocity, Vector3 angularVelocity, float forwardSpeedMetersPerSecond, int groundedWheelCount, VehicleWheelBuffer wheels)
```

## Properties

```csharp
public Vector3 Position { get; }
public Quaternion Orientation { get; }
public Vector3 LinearVelocity { get; }
public Vector3 AngularVelocity { get; }
public float ForwardSpeedMetersPerSecond { get; }
public int GroundedWheelCount { get; }
public VehicleWheelBuffer Wheels { get; }
public Vector3 Forward { get; }
public Vector3 Right { get; }
public Vector3 Up { get; }
```

## Related types

[`VehicleWheelBuffer`](/reference/smoke-physics/vehiclewheelbuffer/)
