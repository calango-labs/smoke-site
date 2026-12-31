---
title: "PersistedEntityRecord<TRegionKey, TEntityPayload>"
description: "Durable serialized representation of a logical entity without temporary SlotHandle or scene object references."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/RegionalDeltaTracker.cs)

Durable serialized representation of a logical entity without temporary [`SlotHandle`](/reference/smoke-world/slothandle/) or scene object references.

```csharp
public readonly struct PersistedEntityRecord<TRegionKey, TEntityPayload> : IEquatable<PersistedEntityRecord<TRegionKey, TEntityPayload>> where TRegionKey : notnull
```

## Constructors

### PersistedEntityRecord(PersistentEntityId, TRegionKey, TRegionKey, uint, TEntityPayload)

```csharp
public PersistedEntityRecord(PersistentEntityId Id, TRegionKey OriginRegion, TRegionKey CurrentRegion, uint TransferCount, TEntityPayload Payload)
```

Durable serialized representation of a logical entity without temporary [`SlotHandle`](/reference/smoke-world/slothandle/) or scene object references.

## Properties

```csharp
public PersistentEntityId Id { get; init; }
public TRegionKey OriginRegion { get; init; }
public TRegionKey CurrentRegion { get; init; }
public uint TransferCount { get; init; }
public TEntityPayload Payload { get; init; }
```

## Operators

```csharp
public static bool operator !=(PersistedEntityRecord<TRegionKey, TEntityPayload> left, PersistedEntityRecord<TRegionKey, TEntityPayload> right)
public static bool operator ==(PersistedEntityRecord<TRegionKey, TEntityPayload> left, PersistedEntityRecord<TRegionKey, TEntityPayload> right)
```

## Related types

[`PersistentEntityId`](/reference/smoke-world/persistententityid/)
