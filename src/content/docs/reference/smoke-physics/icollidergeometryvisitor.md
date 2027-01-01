---
title: "IColliderGeometryVisitor"
description: "Receives live collision geometry on the physics thread."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/PhysicsWorld.ColliderGeometry.cs)

Receives live collision geometry on the physics thread. Callbacks must leave the world unchanged.

```csharp
public interface IColliderGeometryVisitor
```

## Methods

### TerrainTriangle(Vector3, Vector3, Vector3)

```csharp
void TerrainTriangle(Vector3 a, Vector3 b, Vector3 c)
```

A world-space triangle of a static mesh, such as terrain or a track.

Signatures without a description:

```csharp
void Box(Vector3 center, Quaternion orientation, Vector3 halfSize, bool isStatic, bool isTrigger)
void Capsule(Vector3 center, Quaternion orientation, float radius, float halfLength, bool isCharacter)
void Sphere(Vector3 center, float radius)
```
