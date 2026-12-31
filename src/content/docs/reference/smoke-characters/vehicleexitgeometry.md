---
title: "VehicleExitGeometry"
description: "Distances and anchor offsets in metres relative to the chassis centre."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/VehicleExit.cs)

Distances and anchor offsets in metres relative to the chassis centre.

```csharp
public readonly struct VehicleExitGeometry : IEquatable<VehicleExitGeometry>
```

## Constructors

### VehicleExitGeometry(float, float, float, float, float)

```csharp
public VehicleExitGeometry(float SeatZ, float FloorY, float SillOutsideMeters, float StandOutsideMeters, float RearLaneX)
```

Distances and anchor offsets in metres relative to the chassis centre.

## Properties

```csharp
public float SeatZ { get; init; }
public float FloorY { get; init; }
public float SillOutsideMeters { get; init; }
public float StandOutsideMeters { get; init; }
public float RearLaneX { get; init; }
public static VehicleExitGeometry Default { get; }
```

## Methods

```csharp
public Vector3 SillLocal(Vector3 chassisSize, VehicleExitSide side)
public Vector3 StandLocal(Vector3 chassisSize, VehicleExitSide side)
```

## Operators

```csharp
public static bool operator !=(VehicleExitGeometry left, VehicleExitGeometry right)
public static bool operator ==(VehicleExitGeometry left, VehicleExitGeometry right)
```

## Related types

[`VehicleExitSide`](/reference/smoke-characters/vehicleexitside/)
