---
title: "IColliderGeometryVisitor"
description: "Receives live collision geometry on the physics thread."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/PhysicsWorld.ColliderGeometry.cs)

Receives live collision geometry on the physics thread. Callbacks must leave the world unchanged.

```csharp
public interface IColliderGeometryVisitor
```

## Methods

```csharp
void Box(Vector3 center, Quaternion orientation, Vector3 halfSize, bool isStatic, bool isTrigger)
void Capsule(Vector3 center, Quaternion orientation, float radius, float halfLength, bool isCharacter)
void Sphere(Vector3 center, float radius)
void TerrainTriangle(Vector3 a, Vector3 b, Vector3 c)
```
