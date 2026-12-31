---
title: "ContainerAccessPhase"
description: "Lifecycle phase of an active container access transition."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ContainerAccessController.cs)

Lifecycle phase of an active container access transition.

```csharp
public enum ContainerAccessPhase : byte
```

## Values

- `Idle = 0`
- `Reaching = 1`
- `Completed = 2`
- `Cancelled = 3`
