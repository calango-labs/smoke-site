---
title: "PhysicsShapeId"
description: "Generational handle to a reusable collision shape stored in a PhysicsWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/PhysicsShapeId.cs)

Generational handle to a reusable collision shape stored in a [`PhysicsWorld`](/reference/smoke-physics/physicsworld/).

```csharp
public readonly struct PhysicsShapeId : IEquatable<PhysicsShapeId>
```

## Properties

```csharp
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator ==(PhysicsShapeId left, PhysicsShapeId right)
public static bool operator !=(PhysicsShapeId left, PhysicsShapeId right)
```
