---
title: "HingedDoor"
description: "Defines the collider placement at the two ends of a hinged door's swing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/HingedDoor.cs)

Defines the collider placement at the two ends of a hinged door's swing.

```csharp
public readonly struct HingedDoor : IEquatable<HingedDoor>
```

## Constructors

### HingedDoor(Vector3, Quaternion, Vector3, Quaternion)

```csharp
public HingedDoor(Vector3 ClosedCenter, Quaternion ClosedRotation, Vector3 OpenCenter, Quaternion OpenRotation)
```

Defines the collider placement at the two ends of a hinged door's swing.

## Properties

```csharp
public Vector3 ClosedCenter { get; init; }
public Quaternion ClosedRotation { get; init; }
public Vector3 OpenCenter { get; init; }
public Quaternion OpenRotation { get; init; }
```

## Methods

```csharp
public static HingedDoor Create(Vector3 center, float width, float closedYaw, float swingRadians)
public PhysicsStaticId ReplaceCollider(PhysicsWorld world, PhysicsStaticId current, Vector3 size, bool open)
```

## Operators

```csharp
public static bool operator !=(HingedDoor left, HingedDoor right)
public static bool operator ==(HingedDoor left, HingedDoor right)
```

## Related types

[`PhysicsStaticId`](/reference/smoke-physics/physicsstaticid/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
