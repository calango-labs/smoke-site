---
title: "EntityMaterializationRequest<TRegionKey>"
description: "Immutable snapshot of logical identity, temporary slot handle, owning region, and materialization generation passed to off-thread preparation and owner-thread publication callbacks."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EntityMaterializer.cs)

Immutable snapshot of logical identity, temporary slot handle, owning region, and materialization generation passed to off-thread preparation and owner-thread publication callbacks.

```csharp
public readonly struct EntityMaterializationRequest<TRegionKey> : IEquatable<EntityMaterializationRequest<TRegionKey>> where TRegionKey : notnull
```

## Constructors

### EntityMaterializationRequest(PersistentEntityId, SlotHandle, TRegionKey, ulong)

```csharp
public EntityMaterializationRequest(PersistentEntityId Id, SlotHandle Handle, TRegionKey Region, ulong Generation)
```

Immutable snapshot of logical identity, temporary slot handle, owning region, and materialization generation passed to off-thread preparation and owner-thread publication callbacks.

## Properties

```csharp
public PersistentEntityId Id { get; init; }
public SlotHandle Handle { get; init; }
public TRegionKey Region { get; init; }
public ulong Generation { get; init; }
```

## Operators

```csharp
public static bool operator !=(EntityMaterializationRequest<TRegionKey> left, EntityMaterializationRequest<TRegionKey> right)
public static bool operator ==(EntityMaterializationRequest<TRegionKey> left, EntityMaterializationRequest<TRegionKey> right)
```

## Related types

[`PersistentEntityId`](/reference/smoke-world/persistententityid/), [`SlotHandle`](/reference/smoke-world/slothandle/)
