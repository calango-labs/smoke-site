---
title: "PersistentEntityRegistry<TRegionKey>"
description: "Explicit opt-in registry separating durable PersistentEntityId identities from temporary SlotHandle handles backed by GenerationalSlotPool."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/PersistentEntityRegistry.cs)

Explicit opt-in registry separating durable [`PersistentEntityId`](/reference/smoke-world/persistententityid/) identities from temporary [`SlotHandle`](/reference/smoke-world/slothandle/) handles backed by [`GenerationalSlotPool`](/reference/smoke-world/generationalslotpool/). Distinguishes unloaded references from permanent removals, enforces duplicate-ID rejection, preserves handles across region transfers, and invalidates stale handles on slot reuse. Owned by a single simulation thread (not thread-safe for concurrent mutations).

```csharp
public sealed class PersistentEntityRegistry<TRegionKey> where TRegionKey : notnull
```

## Constructors

```csharp
public PersistentEntityRegistry(int capacity, IEqualityComparer<TRegionKey>? regionComparer = null, ulong initialNextId = 1)
```

## Properties

### ActiveSlots

```csharp
public ReadOnlySpan<int> ActiveSlots { get; }
```

Dense span of currently allocated slot indices for zero-allocation iteration.

Signatures without a description:

```csharp
public int Capacity { get; }
public int ActiveCount { get; }
public int AvailableCount { get; }
public int PermanentlyRemovedCount { get; }
public int RegionCount { get; }
public ulong NextSequentialId { get; }
```

## Methods

### AllocateId()

```csharp
public PersistentEntityId AllocateId()
```

Allocates a fresh sequential [`PersistentEntityId`](/reference/smoke-world/persistententityid/) that is neither currently active nor permanently removed, staying strictly below the authored stable-key range.

### AdvanceNextId(ulong)

```csharp
public void AdvanceNextId(ulong minimumNextValue)
```

Advances the sequential ID cursor so future [`PersistentEntityRegistry.AllocateId`](/reference/smoke-world/persistententityregistry-1/) calls never reuse IDs below `minimumNextValue`.

### TryRegister(PersistentEntityId, TRegionKey, out SlotHandle)

```csharp
public EntityRegistrationStatus TryRegister(PersistentEntityId id, TRegionKey region, out SlotHandle handle)
```

Registers a durable `id` in `region` and allocates a temporary [`SlotHandle`](/reference/smoke-world/slothandle/). Rejects invalid IDs, permanently removed IDs, duplicate IDs, and exhausted capacity without mutating existing records.

### TryRegister(PersistentEntityId, TRegionKey, TRegionKey, uint, out SlotHandle)

```csharp
public EntityRegistrationStatus TryRegister(PersistentEntityId id, TRegionKey originRegion, TRegionKey currentRegion, uint transferCount, out SlotHandle handle)
```

Registers a durable `id` with explicit `originRegion`, `currentRegion`, and `transferCount` (for example, when restoring a previously transferred entity).

### Resolve(PersistentEntityId, out LogicalEntityRecord&lt;TRegionKey>)

```csharp
public EntityResolutionStatus Resolve(PersistentEntityId id, out LogicalEntityRecord<TRegionKey> record)
```

Resolves `id` without requiring any scene object, distinguishing [`EntityResolutionStatus.NotLoaded`](/reference/smoke-world/entityresolutionstatus/) from [`EntityResolutionStatus.PermanentlyRemoved`](/reference/smoke-world/entityresolutionstatus/).

### TryTransfer(PersistentEntityId, TRegionKey)

```csharp
public EntityTransferStatus TryTransfer(PersistentEntityId id, TRegionKey destinationRegion)
```

Transfers a live logical entity to `destinationRegion` while preserving both its [`PersistentEntityId`](/reference/smoke-world/persistententityid/) and its temporary [`SlotHandle`](/reference/smoke-world/slothandle/).

### TryTransfer(SlotHandle, TRegionKey)

```csharp
public EntityTransferStatus TryTransfer(SlotHandle handle, TRegionKey destinationRegion)
```

Transfers a live logical entity identified by `handle` to `destinationRegion` while preserving both its ID and handle.

### Unload(PersistentEntityId)

```csharp
public bool Unload(PersistentEntityId id)
```

Unloads a live entity from the active pool without permanently removing it. Its [`SlotHandle`](/reference/smoke-world/slothandle/) is invalidated and the slot may be reused with a higher generation; subsequent lookups of `id` return [`EntityResolutionStatus.NotLoaded`](/reference/smoke-world/entityresolutionstatus/) and the ID may be registered again later.

### Unload(SlotHandle)

```csharp
public bool Unload(SlotHandle handle)
```

Unloads a live entity by its temporary [`SlotHandle`](/reference/smoke-world/slothandle/) without tombstoning its ID.

### UnloadRegion(TRegionKey)

```csharp
public int UnloadRegion(TRegionKey region)
```

Unloads all live entities currently owned by `region` without tombstoning them. Returns the number of entities unloaded.

### RemovePermanently(PersistentEntityId)

```csharp
public bool RemovePermanently(PersistentEntityId id)
```

Permanently removes `id`, releasing its active slot if loaded and recording a tombstone so subsequent lookups return [`EntityResolutionStatus.PermanentlyRemoved`](/reference/smoke-world/entityresolutionstatus/) and future registration attempts are rejected. Works for both loaded and unloaded valid IDs. Returns `true` if the ID transitioned to permanently removed; `false` if the ID is invalid or was already permanently removed.

### RemovePermanently(SlotHandle)

```csharp
public bool RemovePermanently(SlotHandle handle)
```

Permanently removes a live entity by its temporary [`SlotHandle`](/reference/smoke-world/slothandle/).

### CopyRegionEntities(TRegionKey, Span&lt;PersistentEntityId>)

```csharp
public int CopyRegionEntities(TRegionKey region, Span<PersistentEntityId> destination)
```

Copies the live [`PersistentEntityId`](/reference/smoke-world/persistententityid/) values owned by `region` into `destination`.

### CopyPermanentlyRemovedIds(Span&lt;PersistentEntityId>)

```csharp
public int CopyPermanentlyRemovedIds(Span<PersistentEntityId> destination)
```

Copies all permanently removed (tombstoned) IDs into `destination`.

### Clear()

```csharp
public void Clear()
```

Clears all active records, region indices, and tombstones while advancing slot generations so all previously issued [`SlotHandle`](/reference/smoke-world/slothandle/) values remain invalid.

Signatures without a description:

```csharp
public EntityResolutionStatus Resolve(PersistentEntityId id)
public bool IsAlive(SlotHandle handle)
public bool IsAlive(PersistentEntityId id)
public bool IsPermanentlyRemoved(PersistentEntityId id)
public bool TryGetHandle(PersistentEntityId id, out SlotHandle handle)
public bool TryGetRecord(SlotHandle handle, out LogicalEntityRecord<TRegionKey> record)
public bool TryGetId(SlotHandle handle, out PersistentEntityId id)
public bool TryGetRecordBySlotIndex(int slotIndex, out LogicalEntityRecord<TRegionKey> record)
public int GetRegionEntityCount(TRegionKey region)
```

## Related types

[`EntityRegistrationStatus`](/reference/smoke-world/entityregistrationstatus/), [`EntityResolutionStatus`](/reference/smoke-world/entityresolutionstatus/), [`EntityTransferStatus`](/reference/smoke-world/entitytransferstatus/), [`PersistentEntityId`](/reference/smoke-world/persistententityid/), [`SlotHandle`](/reference/smoke-world/slothandle/)
