---
title: "VehiclePartDebris"
description: "Turns a newly detached physical part into a pooled body at the caller's authored pivot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Vehicles`](/reference/smoke-vehicles/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Vehicles/VehiclePartDebris.cs)

Turns a newly detached physical part into a pooled body at the caller's authored pivot.

```csharp
public static class VehiclePartDebris
```

## Methods

```csharp
public static bool TryLaunch(PooledDebrisController pool, int slot, Vector3 localPivot, in VehicleContact contact, in VehicleState chassis, float lifetimeSeconds = 12)
```

## Related types

[`PooledDebrisController`](/reference/smoke-physics/pooleddebriscontroller/), [`VehicleContact`](/reference/smoke-physics/vehiclecontact/), [`VehicleState`](/reference/smoke-physics/vehiclestate/)
