---
title: "EntityInspection"
description: "Immutable snapshot of a single gameplay entity and its visual parts."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Immutable snapshot of a single gameplay entity and its visual parts.

```csharp
public sealed class EntityInspection
```

## Constructors

```csharp
public EntityInspection(string id, EntityIdKind idKind, Vector3? position, bool visible, BoundingBox3? boundsWorld, string? boundsUnavailableReason, EntityVisibilityInspection visibility, IReadOnlyList<EntityPartInspection> parts)
```

## Properties

```csharp
public string Id { get; }
public EntityIdKind IdKind { get; }
public Vector3? Position { get; }
public bool Visible { get; }
public BoundingBox3? BoundsWorld { get; }
public string? BoundsUnavailableReason { get; }
public EntityVisibilityInspection Visibility { get; }
public IReadOnlyList<EntityPartInspection> Parts { get; }
```

## Related types

[`EntityIdKind`](/reference/smoke-inspection/entityidkind/), [`EntityPartInspection`](/reference/smoke-inspection/entitypartinspection/), [`EntityVisibilityInspection`](/reference/smoke-inspection/entityvisibilityinspection/), [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
