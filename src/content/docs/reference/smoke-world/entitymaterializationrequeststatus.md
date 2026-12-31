---
title: "EntityMaterializationRequestStatus"
description: "Outcome of requesting materialization for a PersistentEntityId."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EntityMaterializer.cs)

Outcome of requesting materialization for a [`PersistentEntityId`](/reference/smoke-world/persistententityid/).

```csharp
public enum EntityMaterializationRequestStatus : byte
```

## Values

- `Queued = 0`
- `AlreadyMaterialized = 1`
- `AlreadyInProgress = 2`
- `InvalidId = 3`
- `NotLoaded = 4`
- `PermanentlyRemoved = 5`
