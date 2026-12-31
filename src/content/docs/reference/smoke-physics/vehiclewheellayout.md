---
title: "VehicleWheelLayout"
description: "How many wheels carry a VehicleController chassis and where they sit."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/VehicleSettings.cs)

How many wheels carry a [`VehicleController`](/reference/smoke-physics/vehiclecontroller/) chassis and where they sit.

```csharp
public enum VehicleWheelLayout : byte
```

## Values

- `FourWheel = 0`: Two axles with a wheel at each end (indices FrontLeft, FrontRight, RearLeft, RearRight).
- `TwoWheel = 1`: One wheel per axle on the centre line (indices [`VehicleController.Front`](/reference/smoke-physics/vehiclecontroller/) and [`VehicleController.Rear`](/reference/smoke-physics/vehiclecontroller/)), kept upright by a roll stabiliser; riders' lean is a presentation concern.
