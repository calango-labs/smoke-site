---
title: "RagdollBonePose"
description: "Initial world pose and anatomical pivot for a simulated segment."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/RagdollBone.cs)

Initial world pose and anatomical pivot for a simulated segment.

```csharp
public readonly struct RagdollBonePose : IEquatable<RagdollBonePose>
```

## Constructors

### RagdollBonePose(PhysicsBodyState, Vector3)

```csharp
public RagdollBonePose(PhysicsBodyState Body, Vector3 JointPosition)
```

Initial world pose and anatomical pivot for a simulated segment.

## Properties

```csharp
public PhysicsBodyState Body { get; init; }
public Vector3 JointPosition { get; init; }
```

## Operators

```csharp
public static bool operator !=(RagdollBonePose left, RagdollBonePose right)
public static bool operator ==(RagdollBonePose left, RagdollBonePose right)
```

## Related types

[`PhysicsBodyState`](/reference/smoke-physics/physicsbodystate/)
