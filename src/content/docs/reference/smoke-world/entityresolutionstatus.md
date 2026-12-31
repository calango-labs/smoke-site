---
title: "EntityResolutionStatus"
description: "Resolution outcome for a PersistentEntityId lookup."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/PersistentEntityRegistry.cs)

Resolution outcome for a [`PersistentEntityId`](/reference/smoke-world/persistententityid/) lookup.

```csharp
public enum EntityResolutionStatus : byte
```

## Values

- `Invalid = 0`: The supplied ID is [`PersistentEntityId.Invalid`](/reference/smoke-world/persistententityid/).
- `NotLoaded = 1`: The ID is valid and has not been permanently removed, but is not currently loaded.
- `Alive = 2`: The ID maps to a live logical record with a valid temporary [`SlotHandle`](/reference/smoke-world/slothandle/).
- `PermanentlyRemoved = 3`: The ID was permanently removed (tombstoned) and must not be treated as unloaded.
