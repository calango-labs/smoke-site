---
title: "EntityBinding"
description: "Associates a caller-provided semantic identifier with an EntityBinding.Entity handle."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Associates a caller-provided semantic identifier with an [`EntityBinding.Entity`](/reference/smoke-inspection/entitybinding/) handle.

```csharp
public readonly struct EntityBinding : IEquatable<EntityBinding>
```

## Constructors

### EntityBinding(string, Entity)

```csharp
public EntityBinding(string Id, Entity Entity)
```

Associates a caller-provided semantic identifier with an [`EntityBinding.Entity`](/reference/smoke-inspection/entitybinding/) handle.

## Properties

```csharp
public string Id { get; init; }
public Entity Entity { get; init; }
```

## Operators

```csharp
public static bool operator !=(EntityBinding left, EntityBinding right)
public static bool operator ==(EntityBinding left, EntityBinding right)
```

## Related types

[`Entity`](/reference/smoke-hosting/entity/)
