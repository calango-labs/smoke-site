---
title: "PhysicsConstraintId"
description: "Generational handle identifying a solver constraint added to a PhysicsWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/PhysicsConstraintId.cs)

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
