---
title: "VehicleContact"
description: "Closing contact sampled before the solver."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/VehicleContacts.cs)

Closing contact sampled before the solver. Local coordinates use the chassis pose at contact.

```csharp
public readonly struct VehicleContact : IEquatable<VehicleContact>
```

## Constructors

### VehicleContact(Vector3, Vector3, Vector3, Vector3, float, float, float, VehicleContactResistance, PhysicsBodyId, PhysicsStaticId, CharacterController?)

```csharp
public VehicleContact(Vector3 LocalPoint, Vector3 LocalOutwardNormal, Vector3 WorldPoint, Vector3 WorldOutwardNormal, float ClosingSpeed, float EstimatedImpulse, float OtherMassKg, VehicleContactResistance Resistance, PhysicsBodyId OtherBody, PhysicsStaticId OtherStatic, CharacterController? Character)
```

Closing contact sampled before the solver. Local coordinates use the chassis pose at contact.

## Properties

```csharp
public Vector3 LocalPoint { get; init; }
public Vector3 LocalOutwardNormal { get; init; }
public Vector3 WorldPoint { get; init; }
public Vector3 WorldOutwardNormal { get; init; }
public float ClosingSpeed { get; init; }
public float EstimatedImpulse { get; init; }
public float OtherMassKg { get; init; }
public VehicleContactResistance Resistance { get; init; }
public PhysicsBodyId OtherBody { get; init; }
public PhysicsStaticId OtherStatic { get; init; }
public CharacterController? Character { get; init; }
```

## Operators

```csharp
public static bool operator !=(VehicleContact left, VehicleContact right)
public static bool operator ==(VehicleContact left, VehicleContact right)
```

## Related types

[`CharacterController`](/reference/smoke-physics/charactercontroller/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsStaticId`](/reference/smoke-physics/physicsstaticid/), [`VehicleContactResistance`](/reference/smoke-physics/vehiclecontactresistance/)
