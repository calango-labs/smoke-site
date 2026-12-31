---
title: "PhysicsModule"
description: "Queries borrow the world."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/PhysicsModule.cs)

Queries borrow the world. Dynamics explicitly opt into one integration per fixed tick.

```csharp
public static class PhysicsModule
```

## Methods

```csharp
public static GameHostBuilder AddCollisionQueries(this GameHostBuilder builder, ICollisionQueries queries)
public static GameHostBuilder AddPhysics(this GameHostBuilder builder, PhysicsWorld world)
```

## Related types

[`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/), [`ICollisionQueries`](/reference/smoke-physics/icollisionqueries/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
