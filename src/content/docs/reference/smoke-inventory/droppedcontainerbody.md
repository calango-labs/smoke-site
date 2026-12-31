---
title: "DroppedContainerBody"
description: "Allocation-free lifecycle wrapper managing a PhysicsWorld dynamic rigid body for a quick-dropped container or backpack until picked up, replaced, or disposed."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/DroppedContainerBody.cs)

Allocation-free lifecycle wrapper managing a [`PhysicsWorld`](/reference/smoke-physics/physicsworld/) dynamic rigid body for a quick-dropped container or backpack until picked up, replaced, or disposed.

```csharp
public struct DroppedContainerBody
```

## Properties

### DefaultContainerFilter

```csharp
public static CollisionFilter DefaultContainerFilter { get; }
```

Collides with static terrain/obstacles and other dynamic world objects without blocking character capsules.

Signatures without a description:

```csharp
public readonly bool HasPhysicsBody { get; }
public readonly PhysicsBodyId BodyId { get; }
public readonly Vector3 BoxSize { get; }
public readonly Vector3 Position { get; }
public readonly Quaternion Orientation { get; }
```

## Methods

```csharp
public void Attach(PhysicsWorld physicsWorld, Vector3 boxSize, Vector3 centerPosition, Quaternion orientation, float massKg, Vector3 initialLinearVelocity, Vector3 initialAngularImpulse, CollisionFilter? filter = null)
public bool SyncFromPhysics(PhysicsWorld? physicsWorld, out Vector3 centerPosition, out Quaternion orientation)
public void Detach(PhysicsWorld? physicsWorld)
```

## Related types

[`CollisionFilter`](/reference/smoke-physics/collisionfilter/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
