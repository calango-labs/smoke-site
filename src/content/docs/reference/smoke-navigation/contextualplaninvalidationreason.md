---
title: "ContextualPlanInvalidationReason"
description: "Reason why a previously planned contextual route is no longer valid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/ContextualTraversal.cs)

Reason why a previously planned contextual route is no longer valid.

```csharp
public enum ContextualPlanInvalidationReason : byte
```

## Values

- `None = 0`
- `LinkRemoved = 1`
- `LinkUnavailable = 2`
- `TileUnloaded = 3`
- `AgentIncompatible = 4`
- `NavMeshDisconnected = 5`
