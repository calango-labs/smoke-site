---
title: "EntityMaterializerOptions"
description: "Configuration budgets and affinity checks for EntityMaterializer<TRegionKey, TPrepared, TRepresentation>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EntityMaterializer.cs)

Configuration budgets and affinity checks for [`EntityMaterializer<TRegionKey, TPrepared, TRepresentation>`](/reference/smoke-world/entitymaterializer-3/).

```csharp
public sealed record EntityMaterializerOptions : IEquatable<EntityMaterializerOptions>
```

## Constructors

```csharp
public EntityMaterializerOptions()
```

## Properties

### EnforceStrictThreadAffinity

```csharp
public bool EnforceStrictThreadAffinity { get; init; }
```

When true, throws if owner-thread methods are called from a different OS thread than the constructor.

Signatures without a description:

```csharp
public int MaxConcurrentLoads { get; init; }
public int MaxPublishPerUpdate { get; init; }
```

## Operators

```csharp
public static bool operator !=(EntityMaterializerOptions? left, EntityMaterializerOptions? right)
public static bool operator ==(EntityMaterializerOptions? left, EntityMaterializerOptions? right)
```
