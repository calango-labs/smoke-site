---
title: "EntityPart"
description: "Read-only geometry and entity-relative placement of one visual part belonging to an Entity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameScene.cs)

Read-only geometry and entity-relative placement of one visual part belonging to an [`Entity`](/reference/smoke-hosting/entity/).

```csharp
public readonly struct EntityPart : IEquatable<EntityPart>
```

## Constructors

### EntityPart(string, Vector3, Vector3, BoundingBox3)

```csharp
public EntityPart(string MeshName, Vector3 Offset, Vector3 Scale, BoundingBox3 LocalBounds)
```

Read-only geometry and entity-relative placement of one visual part belonging to an [`Entity`](/reference/smoke-hosting/entity/).

## Properties

```csharp
public string MeshName { get; init; }
public Vector3 Offset { get; init; }
public Vector3 Scale { get; init; }
public BoundingBox3 LocalBounds { get; init; }
```

## Operators

```csharp
public static bool operator !=(EntityPart left, EntityPart right)
public static bool operator ==(EntityPart left, EntityPart right)
```

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
