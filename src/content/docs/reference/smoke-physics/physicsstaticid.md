---
title: "PhysicsStaticId"
description: "Generational handle identifying a static collider added to a PhysicsWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CollisionFilter.cs)

Generational handle identifying a static collider added to a [`PhysicsWorld`](/reference/smoke-physics/physicsworld/).

```csharp
public readonly struct PhysicsStaticId : IEquatable<PhysicsStaticId>
```

## Properties

```csharp
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(PhysicsStaticId left, PhysicsStaticId right)
public static bool operator ==(PhysicsStaticId left, PhysicsStaticId right)
```
