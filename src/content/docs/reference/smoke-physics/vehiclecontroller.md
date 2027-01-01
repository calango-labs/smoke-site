---
title: "VehicleController"
description: "Allocation-free raycast suspension vehicle controller running on PhysicsWorld (BepuPhysics v2)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/VehicleController.cs)

Allocation-free raycast suspension vehicle controller running on [`PhysicsWorld`](/reference/smoke-physics/physicsworld/) (BepuPhysics v2). Supports spring-damper suspension, Ackermann-style front steering, AWD drive/braking, handbrake, and surface grip scaling. A [`VehicleWheelLayout.TwoWheel`](/reference/smoke-physics/vehiclewheellayout/) chassis rides on one wheel per axle and a roll stabiliser holds it upright.

```csharp
public sealed class VehicleController : IDisposable
```

## Constructors

```csharp
public VehicleController(PhysicsWorld world, Vector3 initialPosition, Quaternion initialOrientation, VehicleSettings? settings = null, CollisionFilter? filter = null)
```

## Fields

### WheelCount

```csharp
public const int WheelCount = 4
```

Wheel slots in [`VehicleState.Wheels`](/reference/smoke-physics/vehiclestate/); a layout uses the first [`VehicleController.ActiveWheelCount`](/reference/smoke-physics/vehiclecontroller/).

### Front

```csharp
public const int Front = 0
```

Front wheel of a [`VehicleWheelLayout.TwoWheel`](/reference/smoke-physics/vehiclewheellayout/) chassis.

### Rear

```csharp
public const int Rear = 1
```

Rear wheel of a [`VehicleWheelLayout.TwoWheel`](/reference/smoke-physics/vehiclewheellayout/) chassis.

### StandstillHoldSpeedMetersPerSecond

```csharp
public const float StandstillHoldSpeedMetersPerSecond = 0.5
```

Below this speed with no throttle the brakes hold the vehicle still, on a slope too.

Signatures without a description:

```csharp
public const int FrontLeft = 0
public const int FrontRight = 1
public const int RearLeft = 2
public const int RearRight = 3
```

## Properties

### ActiveWheelCount

```csharp
public int ActiveWheelCount { get; }
```

Wheels in use: indices \[0, ActiveWheelCount) of [`VehicleState.Wheels`](/reference/smoke-physics/vehiclestate/).

### SmoothedSteer

```csharp
public float SmoothedSteer { get; }
```

Steering input after the critically damped smoothing the wheels follow, in \[-1, 1\]; positive steers right.

### WheelDynamics

```csharp
public VehicleWheelDynamics? WheelDynamics { get; }
```

The object returned by [`VehicleController.EnableWheelDynamics`](/reference/smoke-physics/vehiclecontroller/), or null for the default tire model.

Signatures without a description:

```csharp
public VehicleSettings Settings { get; }
public PhysicsBodyId ChassisBodyId { get; }
public VehicleState State { get; }
public bool IsFrozen { get; }
public bool IsFlipped { get; }
```

## Methods

### IsFrontWheel(int)

```csharp
public bool IsFrontWheel(int index)
```

Whether wheel `index` steers (the front axle).

### LocalWheelOffset(int)

```csharp
public Vector3 LocalWheelOffset(int index)
```

Wheel `index`'s suspension attachment in the chassis frame.

### EnableContactTracking()

```csharp
public void EnableContactTracking()
```

Enables per-step closing-contact tracking and ragdoll fling handling for this vehicle. Calling this method only from games that need contact telemetry allows Native AOT to trim the tracker when unused.

### EnableWheelDynamics(in VehicleDynamicsSettings)

```csharp
public VehicleWheelDynamics EnableWheelDynamics(in VehicleDynamicsSettings settings)
```

Replaces the default tire forces and visual wheel spin with slip-based tires, a drivetrain and aerodynamics. Suspension, anti-roll, steering, sleep and contacts are unchanged. Only callers of this method keep the implementation in a Native AOT build. [`VehicleSettings.MaxDriveForceNewtons`](/reference/smoke-physics/vehiclesettings/), [`VehicleSettings.LateralGripCoefficient`](/reference/smoke-physics/vehiclesettings/) and [`VehicleSettings.RollingResistance`](/reference/smoke-physics/vehiclesettings/) no longer apply, and gearing and drag set the forward top speed.

- Throws `ArgumentOutOfRangeException`: A parameter is invalid.
- Throws `InvalidOperationException`: Wheel dynamics are already enabled.

### DrainContacts(Span&lt;VehicleContact>)

```csharp
public int DrainContacts(Span<VehicleContact> destination)
```

Consumes contacts from the last world step, retaining any events that do not fit.

### ApplyRolloverRecovery(float)

```csharp
public void ApplyRolloverRecovery(float deltaSeconds)
```

Applies a righting torque and controlled lift to recover a flipped 4-wheel chassis.

### SetFrozen(bool)

```csharp
public void SetFrozen(bool frozen)
```

Freezes or unfreezes the chassis body when its terrain chunk loses or regains physics residency.

### ComputeAckermannAngles(float, float, float, out float, out float)

```csharp
public static void ComputeAckermannAngles(float centerSteerRadians, float wheelbaseMeters, float trackHalfWidthMeters, out float leftRadians, out float rightRadians)
```

Computes exact Ackermann front-wheel steering angles so the inner wheel tracks a tighter turning radius than the outer wheel around a shared instantaneous center of rotation.

### SetPose(Vector3, Quaternion, bool)

```csharp
public void SetPose(Vector3 position, Quaternion orientation, bool resetVelocity = true)
```

Repositions the vehicle chassis and optionally clears its linear and angular velocities.

### ApplyForces(in VehicleInput, float, float, float, ReadOnlySpan&lt;VehicleWheelCondition>, bool)

```csharp
public VehicleState ApplyForces(in VehicleInput input, float deltaSeconds, float surfaceGripMultiplier = 1, float enginePowerMultiplier = 1, ReadOnlySpan<VehicleWheelCondition> wheelConditions = default, bool stabilizeTwoWheeler = true)
```

Evaluates suspension raycasts and applies spring-damper, steering, drive, and braking impulses to the chassis body before [`PhysicsWorld.Step`](/reference/smoke-physics/physicsworld/). Zero heap allocations.

### RefreshState()

```csharp
public VehicleState RefreshState()
```

Refreshes [`VehicleController.State`](/reference/smoke-physics/vehiclecontroller/) after [`PhysicsWorld.Step`](/reference/smoke-physics/physicsworld/) without applying new forces.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`CollisionFilter`](/reference/smoke-physics/collisionfilter/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/), [`VehicleContact`](/reference/smoke-physics/vehiclecontact/), [`VehicleDynamicsSettings`](/reference/smoke-physics/vehicledynamicssettings/), [`VehicleInput`](/reference/smoke-physics/vehicleinput/), [`VehicleSettings`](/reference/smoke-physics/vehiclesettings/), [`VehicleState`](/reference/smoke-physics/vehiclestate/), [`VehicleWheelCondition`](/reference/smoke-physics/vehiclewheelcondition/), [`VehicleWheelDynamics`](/reference/smoke-physics/vehiclewheeldynamics/)
