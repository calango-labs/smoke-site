---
title: "VehicleExit"
description: "Exit geometry in chassis space with the nose toward -Z and driver on -X."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/VehicleExit.cs)

Exit geometry in chassis space with the nose toward -Z and driver on -X.

```csharp
public static class VehicleExit
```

## Methods

### OutwardYaw(float, VehicleExitSide)

```csharp
public static float OutwardYaw(float vehicleYaw, VehicleExitSide side)
```

Yaw facing out of the door (radians, 0 faces -Z, positive turns left about +Y).

### StandYaw(float, VehicleExitSide)

```csharp
public static float StandYaw(float vehicleYaw, VehicleExitSide side)
```

Yaw once clear: toward the front of the vehicle beside a door, away from it behind the tailgate.

Signatures without a description:

```csharp
public static Vector3 SillLocal(Vector3 chassisSize, VehicleExitSide side)
public static Vector3 StandLocal(Vector3 chassisSize, VehicleExitSide side)
```

## Related types

[`VehicleExitSide`](/reference/smoke-characters/vehicleexitside/)
