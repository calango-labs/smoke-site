---
title: "EntityRegistrationStatus"
description: "Outcome of attempting to register a PersistentEntityId."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/PersistentEntityRegistry.cs)

Outcome of attempting to register a [`PersistentEntityId`](/reference/smoke-world/persistententityid/).

```csharp
public enum EntityRegistrationStatus : byte
```

## Values

- `Registered = 0`
- `InvalidId = 1`
- `PermanentlyRemoved = 2`
- `DuplicateInSameRegion = 3`
- `DuplicateInOtherRegion = 4`
- `CapacityExceeded = 5`
