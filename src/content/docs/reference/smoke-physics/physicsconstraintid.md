---
title: "PhysicsConstraintId"
description: "Generational handle identifying a solver constraint added to a PhysicsWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/PhysicsConstraintId.cs)

Generational handle identifying a solver constraint added to a [`PhysicsWorld`](/reference/smoke-physics/physicsworld/).

```csharp
public readonly struct PhysicsConstraintId : IEquatable<PhysicsConstraintId>
```

## Properties

```csharp
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(PhysicsConstraintId left, PhysicsConstraintId right)
public static bool operator ==(PhysicsConstraintId left, PhysicsConstraintId right)
```
