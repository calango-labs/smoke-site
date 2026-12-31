---
title: "ContextualPlanInvalidationReason"
description: "Reason why a previously planned contextual route is no longer valid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/ContextualTraversal.cs)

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
