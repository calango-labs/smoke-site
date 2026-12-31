---
title: "DestructiblePropRecord"
description: "Public struct in Smoke.World."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/DestructiblePropCoordinator.cs)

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
