---
title: "EntityMaterializationState"
description: "Transient materialization lifecycle state of a logical entity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EntityMaterializer.cs)

Transient materialization lifecycle state of a logical entity.

```csharp
public enum EntityMaterializationState : byte
```

## Values

- `Unmaterialized = 0`: No active representation or pending materialization work.
- `Queued = 1`: Waiting for an available load slot to begin off-thread preparation.
- `Loading = 2`: Off-thread preparation is currently in flight.
- `ReadyToPublish = 3`: Prepared data is staged and waiting for owner-thread publication.
- `Materialized = 4`: A live transient representation is published on the owner thread.
- `Failed = 5`: Preparation or publication failed; the logical record remains intact and may be retried.
