---
title: "CameraVisibilityInspector"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public static class CameraVisibilityInspector
```

## Methods

```csharp
public static CameraSightlineInspection EvaluateLineOfSight(string entityId, PhysicsWorld? world, Vector3 cameraEye, IReadOnlyList<Vector3> targetSamplePoints, CollisionLayer layerMask = (CollisionLayer)4294967279, CharacterController? ignoredCharacter = null)
```

## Related types

[`CameraSightlineInspection`](/reference/smoke-inspection/camerasightlineinspection/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
