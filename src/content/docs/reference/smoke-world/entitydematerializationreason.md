---
title: "EntityDematerializationReason"
description: "Reason why a materialized transient representation is being torn down."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EntityMaterializer.cs)

Reason why a materialized transient representation is being torn down.

```csharp
public enum EntityDematerializationReason : byte
```

## Values

- `Requested = 0`: Caller explicitly requested dematerialization of this entity.
- `RegionUnloaded = 1`: The entity's owning region was dematerialized or unloaded.
- `LogicalUnloaded = 2`: The logical entity was unloaded from [`PersistentEntityRegistry<TRegionKey>`](/reference/smoke-world/persistententityregistry-1/).
- `PermanentlyRemoved = 3`: The logical entity was permanently removed (tombstoned).
- `Disposing = 4`: The materializer itself is being disposed.
