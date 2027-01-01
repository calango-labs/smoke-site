---
title: "VehicleWheelDynamics"
description: "Slip-based tires, engine, gearbox, differential and aerodynamics of one vehicle, attached by VehicleController.EnableWheelDynamics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/VehicleWheelDynamics.cs)

Slip-based tires, engine, gearbox, differential and aerodynamics of one vehicle, attached by [`VehicleController.EnableWheelDynamics`](/reference/smoke-physics/vehiclecontroller/). Allocation-free and deterministic after enabling.

```csharp
public sealed class VehicleWheelDynamics
```

## Properties

### Gear

```csharp
public int Gear { get; }
```

Engaged gear: -1 is reverse, 1 is first.

### ForwardGearCount

```csharp
public int ForwardGearCount { get; }
```

Number of forward gears.

### EngineRpm

```csharp
public float EngineRpm { get; }
```

Engine speed, between idle and redline.

### IsShifting

```csharp
public bool IsShifting { get; }
```

True while a gear change interrupts the drive torque.

### AerodynamicDragScale

```csharp
public float AerodynamicDragScale { get; set; }
```

Multiplies aerodynamic drag, for example below 1 in another car's slipstream; the caller decides when. Stays until changed; negative or non-finite values count as 1.

## Methods

### Wheel(int)

```csharp
public VehicleWheelTelemetry Wheel(int index)
```

Telemetry of one wheel of the layout.

### ShiftUp()

```csharp
public bool ShiftUp()
```

Requests the next forward gear; false in reverse or in top gear.

### ShiftDown()

```csharp
public bool ShiftDown()
```

Requests the previous forward gear; false in reverse, in first, or when it would over-rev the engine.

## Related types

[`VehicleWheelTelemetry`](/reference/smoke-physics/vehiclewheeltelemetry/)
