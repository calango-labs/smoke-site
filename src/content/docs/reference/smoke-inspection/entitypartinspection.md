---
title: "EntityPartInspection"
description: "Immutable snapshot of one visual part (primary visual or attachment) owned by an entity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Immutable snapshot of one visual part (primary visual or attachment) owned by an entity.

```csharp
public sealed class EntityPartInspection
```

## Constructors

```csharp
public EntityPartInspection(int partIndex, string role, string meshName, Vector3 offset, Vector3? worldPosition, Vector3 scale, BoundingBox3? boundsWorld, string? boundsUnavailableReason)
```

## Properties

```csharp
public int PartIndex { get; }
public string Role { get; }
public string MeshName { get; }
public Vector3 Offset { get; }
public Vector3? WorldPosition { get; }
public Vector3 Scale { get; }
public BoundingBox3? BoundsWorld { get; }
public string? BoundsUnavailableReason { get; }
```

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
