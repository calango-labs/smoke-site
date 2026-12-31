---
title: "LogicalEntityRecord<TRegionKey>"
description: "Live logical record associating a durable PersistentEntityId with its temporary generational SlotHandle and owning region metadata, without any scene dependency."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/PersistentEntityRegistry.cs)

Live logical record associating a durable [`PersistentEntityId`](/reference/smoke-world/persistententityid/) with its temporary generational [`SlotHandle`](/reference/smoke-world/slothandle/) and owning region metadata, without any scene dependency.

```csharp
public readonly struct LogicalEntityRecord<TRegionKey> : IEquatable<LogicalEntityRecord<TRegionKey>> where TRegionKey : notnull
```

## Constructors

### LogicalEntityRecord(PersistentEntityId, SlotHandle, TRegionKey, TRegionKey, uint)

```csharp
public LogicalEntityRecord(PersistentEntityId Id, SlotHandle Handle, TRegionKey OriginRegion, TRegionKey CurrentRegion, uint TransferCount)
```

Live logical record associating a durable [`PersistentEntityId`](/reference/smoke-world/persistententityid/) with its temporary generational [`SlotHandle`](/reference/smoke-world/slothandle/) and owning region metadata, without any scene dependency.

## Properties

```csharp
public PersistentEntityId Id { get; init; }
public SlotHandle Handle { get; init; }
public TRegionKey OriginRegion { get; init; }
public TRegionKey CurrentRegion { get; init; }
public uint TransferCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(LogicalEntityRecord<TRegionKey> left, LogicalEntityRecord<TRegionKey> right)
public static bool operator ==(LogicalEntityRecord<TRegionKey> left, LogicalEntityRecord<TRegionKey> right)
```

## Related types

[`PersistentEntityId`](/reference/smoke-world/persistententityid/), [`SlotHandle`](/reference/smoke-world/slothandle/)
