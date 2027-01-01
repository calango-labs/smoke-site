---
title: "PhysicsBodyInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record PhysicsBodyInspection : IEquatable<PhysicsBodyInspection>
```

## Constructors

```csharp
public PhysicsBodyInspection(string EntityId, bool Available, string? UnavailableReason, string? ShapeKind, Vector3? Position, BoundingBox3? CollisionBounds, string? CollisionLayer, string? CollisionMask, bool IsTrigger, bool? IsGrounded = null, Vector3? GroundNormal = null, float? CapsuleHeight = null, float? CapsuleRadius = null)
```

## Properties

```csharp
public string EntityId { get; init; }
public bool Available { get; init; }
public string? UnavailableReason { get; init; }
public string? ShapeKind { get; init; }
public Vector3? Position { get; init; }
public BoundingBox3? CollisionBounds { get; init; }
public string? CollisionLayer { get; init; }
public string? CollisionMask { get; init; }
public bool IsTrigger { get; init; }
public bool? IsGrounded { get; init; }
public Vector3? GroundNormal { get; init; }
public float? CapsuleHeight { get; init; }
public float? CapsuleRadius { get; init; }
```

## Operators

```csharp
public static bool operator !=(PhysicsBodyInspection? left, PhysicsBodyInspection? right)
public static bool operator ==(PhysicsBodyInspection? left, PhysicsBodyInspection? right)
```

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
