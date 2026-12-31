---
title: "DestructiblePropRecord"
description: "Public struct in Smoke.World."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/DestructiblePropCoordinator.cs)

```csharp
public readonly struct DestructiblePropRecord : IEquatable<DestructiblePropRecord>
```

## Constructors

```csharp
public DestructiblePropRecord(PhysicsStaticId StaticId, VehicleContactResistance Resistance, float BreakImpulseThreshold, int DebrisSlot)
```

## Properties

```csharp
public PhysicsStaticId StaticId { get; init; }
public VehicleContactResistance Resistance { get; init; }
public float BreakImpulseThreshold { get; init; }
public int DebrisSlot { get; init; }
```

## Operators

```csharp
public static bool operator !=(DestructiblePropRecord left, DestructiblePropRecord right)
public static bool operator ==(DestructiblePropRecord left, DestructiblePropRecord right)
```

## Related types

[`PhysicsStaticId`](/reference/smoke-physics/physicsstaticid/), [`VehicleContactResistance`](/reference/smoke-physics/vehiclecontactresistance/)
