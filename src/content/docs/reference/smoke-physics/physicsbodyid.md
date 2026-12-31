---
title: "PhysicsBodyId"
description: "Identifies a dynamic body for its lifetime in the world that created it."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/PhysicsBodyId.cs)

Identifies a dynamic body for its lifetime in the world that created it.

```csharp
public readonly struct PhysicsBodyId : IEquatable<PhysicsBodyId>
```

## Properties

```csharp
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(PhysicsBodyId left, PhysicsBodyId right)
public static bool operator ==(PhysicsBodyId left, PhysicsBodyId right)
```
