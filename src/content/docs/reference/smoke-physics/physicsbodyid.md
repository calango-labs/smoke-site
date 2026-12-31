---
title: "PhysicsBodyId"
description: "Identifies a dynamic body for its lifetime in the world that created it."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/PhysicsBodyId.cs)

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
