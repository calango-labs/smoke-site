---
title: "EntityTransferStatus"
description: "Outcome of attempting to transfer a logical entity to another region."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/PersistentEntityRegistry.cs)

Outcome of attempting to transfer a logical entity to another region.

```csharp
public enum EntityTransferStatus : byte
```

## Values

- `Transferred = 0`
- `InvalidId = 1`
- `NotLoaded = 2`
- `PermanentlyRemoved = 3`
- `AlreadyInRegion = 4`
