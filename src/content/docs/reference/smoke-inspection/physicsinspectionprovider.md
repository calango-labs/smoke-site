---
title: "PhysicsInspectionProvider"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public static class PhysicsInspectionProvider
```

## Methods

```csharp
public static PhysicsSubsystemInspection Unavailable(string reason)
public static PhysicsSubsystemInspection Capture(PhysicsWorld? world, IReadOnlyList<(string EntityId, PhysicsBodyId BodyId)>? bodies = null, IReadOnlyList<(string EntityId, CharacterController Character)>? characters = null)
```

## Related types

[`PhysicsSubsystemInspection`](/reference/smoke-inspection/physicssubsysteminspection/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
