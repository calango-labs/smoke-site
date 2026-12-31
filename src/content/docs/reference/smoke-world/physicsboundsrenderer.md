---
title: "PhysicsBoundsRenderer"
description: "Draws nearby simulation geometry using depth-tested edges."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/PhysicsBoundsRenderer.cs)

Draws nearby simulation geometry using depth-tested edges.

```csharp
public sealed class PhysicsBoundsRenderer : IColliderGeometryVisitor
```

## Constructors

```csharp
public PhysicsBoundsRenderer()
```

## Properties

```csharp
public bool Enabled { get; set; }
```

## Methods

```csharp
public void Draw(IViewportRenderer renderer, PhysicsWorld world, Vector3 eye)
public void Release(IViewportRenderer renderer)
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`IColliderGeometryVisitor`](/reference/smoke-physics/icollidergeometryvisitor/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
