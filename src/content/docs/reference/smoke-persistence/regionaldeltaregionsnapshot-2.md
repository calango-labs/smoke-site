---
title: "RegionalDeltaRegionSnapshot<TRegionKey, TEntityPayload>"
description: "Immutable regional delta payload captured at a specific change version."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Persistence/RegionalDeltaTracker.cs)

Immutable regional delta payload captured at a specific change version.

```csharp
public sealed class RegionalDeltaRegionSnapshot<TRegionKey, TEntityPayload> where TRegionKey : notnull
```

## Constructors

```csharp
public RegionalDeltaRegionSnapshot(TRegionKey region, ulong regionVersion, PersistedEntityRecord<TRegionKey, TEntityPayload>[] entities, PersistentEntityId[] removedOriginIds, PersistentEntityId[] transferredOutOriginIds)
```

## Properties

### IsEmpty

```csharp
public bool IsEmpty { get; }
```

True when the region holds no live entities, no removed origin objects, and no transferred-out origin markers, allowing the store to drop its region blob from the manifest.

Signatures without a description:

```csharp
public TRegionKey Region { get; }
public ulong RegionVersion { get; }
public PersistedEntityRecord<TRegionKey, TEntityPayload>[] Entities { get; }
public PersistentEntityId[] RemovedOriginIds { get; }
public PersistentEntityId[] TransferredOutOriginIds { get; }
```

## Related types

[`PersistentEntityId`](/reference/smoke-world/persistententityid/)
