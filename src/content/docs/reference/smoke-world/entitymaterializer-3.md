---
title: "EntityMaterializer<TRegionKey, TPrepared, TRepresentation>"
description: "Explicit opt-in coordinator bridging durable logical records in PersistentEntityRegistry<TRegionKey> with transient materialized representations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EntityMaterializer.cs)

Explicit opt-in coordinator bridging durable logical records in [`PersistentEntityRegistry<TRegionKey>`](/reference/smoke-world/persistententityregistry-1/) with transient materialized representations. Prepares data asynchronously off the scene thread, validates entity ID, slot handle, region, and generation before publishing on the owner thread, preserves transient state before disposal, guarantees single disposal of prepared and materialized resources, and never erases or tombstones logical records when dematerializing.

```csharp
public sealed class EntityMaterializer<TRegionKey, TPrepared, TRepresentation> : IAsyncDisposable where TRegionKey : notnull where TPrepared : class where TRepresentation : class
```

## Constructors

```csharp
public EntityMaterializer(PersistentEntityRegistry<TRegionKey> registry, Func<EntityMaterializationRequest<TRegionKey>, CancellationToken, Task<TPrepared>> prepareAsync, Func<EntityMaterializationRequest<TRegionKey>, TPrepared, TRepresentation> publishOnOwnerThread, Action<EntityDematerializationContext<TRegionKey>, TRepresentation>? preserveOnOwnerThread, Action<TPrepared> disposePrepared, Action<TRepresentation> disposeRepresentation, EntityMaterializerOptions? options = null)
```

## Properties

```csharp
public EntityMaterializerStats Stats { get; }
```

## Methods

### RequestMaterialize(PersistentEntityId)

```csharp
public EntityMaterializationRequestStatus RequestMaterialize(PersistentEntityId id)
```

Requests materialization of a live logical entity in [`PersistentEntityRegistry<TRegionKey>`](/reference/smoke-world/persistententityregistry-1/). If an obsolete load is in progress for a prior region or handle, cancels and retires it before queuing a fresh load with a higher generation.

### RequestMaterializeRegion(TRegionKey)

```csharp
public int RequestMaterializeRegion(TRegionKey region)
```

Requests materialization for every live logical entity currently owned by `region`. Returns the number of newly queued entities.

### Dematerialize(PersistentEntityId, EntityDematerializationReason)

```csharp
public bool Dematerialize(PersistentEntityId id, EntityDematerializationReason reason = EntityDematerializationReason.Requested)
```

Dematerializes or cancels the transient representation for `id` without modifying or tombstoning its logical record in [`PersistentEntityRegistry<TRegionKey>`](/reference/smoke-world/persistententityregistry-1/).

### DematerializeRegion(TRegionKey)

```csharp
public int DematerializeRegion(TRegionKey region)
```

Dematerializes or cancels transient representations belonging to `region` without modifying logical records. Entities that have already transferred to another region keep their live representation intact; obsolete in-flight loads targeted at `region` are cancelled.

### Update()

```csharp
public void Update()
```

Advances materialization on the owner thread: disposes completed retired loads, reconciles with logical registry changes, collects completed preparations, publishes ready representations within [`EntityMaterializerOptions.MaxPublishPerUpdate`](/reference/smoke-world/entitymaterializeroptions/), and starts queued preparations within [`EntityMaterializerOptions.MaxConcurrentLoads`](/reference/smoke-world/entitymaterializeroptions/). Zero managed allocations in steady state when no loads start or complete.

Signatures without a description:

```csharp
public EntityMaterializationState GetState(PersistentEntityId id)
public bool IsMaterialized(PersistentEntityId id)
public bool TryGetRepresentation(PersistentEntityId id, out TRepresentation? representation)
public ValueTask DisposeAsync()
```

## Related types

[`EntityDematerializationReason`](/reference/smoke-world/entitydematerializationreason/), [`EntityMaterializationRequestStatus`](/reference/smoke-world/entitymaterializationrequeststatus/), [`EntityMaterializationState`](/reference/smoke-world/entitymaterializationstate/), [`EntityMaterializerOptions`](/reference/smoke-world/entitymaterializeroptions/), [`EntityMaterializerStats`](/reference/smoke-world/entitymaterializerstats/), [`PersistentEntityId`](/reference/smoke-world/persistententityid/)
