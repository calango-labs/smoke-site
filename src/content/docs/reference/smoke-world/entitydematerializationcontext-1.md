---
title: "EntityDematerializationContext<TRegionKey>"
description: "Context passed to the preservation callback immediately before a transient representation is disposed."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/EntityMaterializer.cs)

Context passed to the preservation callback immediately before a transient representation is disposed.

```csharp
public readonly struct EntityDematerializationContext<TRegionKey> : IEquatable<EntityDematerializationContext<TRegionKey>> where TRegionKey : notnull
```

## Constructors

### EntityDematerializationContext(PersistentEntityId, SlotHandle, TRegionKey, ulong, EntityDematerializationReason)

```csharp
public EntityDematerializationContext(PersistentEntityId Id, SlotHandle Handle, TRegionKey Region, ulong Generation, EntityDematerializationReason Reason)
```

Context passed to the preservation callback immediately before a transient representation is disposed.

## Properties

```csharp
public PersistentEntityId Id { get; init; }
public SlotHandle Handle { get; init; }
public TRegionKey Region { get; init; }
public ulong Generation { get; init; }
public EntityDematerializationReason Reason { get; init; }
```

## Operators

```csharp
public static bool operator !=(EntityDematerializationContext<TRegionKey> left, EntityDematerializationContext<TRegionKey> right)
public static bool operator ==(EntityDematerializationContext<TRegionKey> left, EntityDematerializationContext<TRegionKey> right)
```

## Related types

[`EntityDematerializationReason`](/reference/smoke-world/entitydematerializationreason/), [`PersistentEntityId`](/reference/smoke-world/persistententityid/), [`SlotHandle`](/reference/smoke-world/slothandle/)
