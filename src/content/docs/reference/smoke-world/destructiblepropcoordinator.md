---
title: "DestructiblePropCoordinator"
description: "Tracks breakable static scene colliders (signs, wooden fences, crates) and removes them while launching pooled debris fragments when struck above their impulse threshold."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/DestructiblePropCoordinator.cs)

Tracks breakable static scene colliders (signs, wooden fences, crates) and removes them while launching pooled debris fragments when struck above their impulse threshold.

```csharp
public sealed class DestructiblePropCoordinator
```

## Constructors

```csharp
public DestructiblePropCoordinator()
```

## Properties

```csharp
public int Count { get; }
```

## Methods

```csharp
public void Register(in DestructiblePropRecord prop)
public bool TryBreak(PhysicsWorld world, PhysicsStaticId staticId, Vector3 impactPoint, Vector3 impactDirection, float impulse, PooledDebrisController? debris = null)
public void Clear()
```

## Related types

[`PhysicsStaticId`](/reference/smoke-physics/physicsstaticid/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/), [`PooledDebrisController`](/reference/smoke-physics/pooleddebriscontroller/), [`DestructiblePropRecord`](/reference/smoke-world/destructibleproprecord/)
