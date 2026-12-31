---
title: "VehicleBuoyancy"
description: "Applies buoyancy and drag at four chassis points and returns mean immersion."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Vehicles`](/reference/smoke-vehicles/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Vehicles/VehicleBuoyancy.cs)

Applies buoyancy and drag at four chassis points and returns mean immersion.

```csharp
public static class VehicleBuoyancy
```

## Methods

```csharp
public static float Apply(PhysicsWorld world, VehicleController vehicle, WaterDepthGrid water, float dt, float displacement, float wheelDrag, float immersionDrag)
```

## Related types

[`PhysicsWorld`](/reference/smoke-physics/physicsworld/), [`VehicleController`](/reference/smoke-physics/vehiclecontroller/), [`WaterDepthGrid`](/reference/smoke-world/waterdepthgrid/)
