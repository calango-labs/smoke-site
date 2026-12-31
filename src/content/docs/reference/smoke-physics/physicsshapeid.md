---
title: "PhysicsShapeId"
description: "Generational handle to a reusable collision shape stored in a PhysicsWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/PhysicsShapeId.cs)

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
