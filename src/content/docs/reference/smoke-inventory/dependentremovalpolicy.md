---
title: "DependentRemovalPolicy"
description: "Policy when attempting to remove a part that provides a sub-slot currently occupied by dependent parts."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ModularEquipment.cs)

Policy when attempting to remove a part that provides a sub-slot currently occupied by dependent parts.

```csharp
public enum DependentRemovalPolicy : byte
```

## Values

- `RejectIfDependentsPresent = 0`: Reject removal while any dependent sub-slot is occupied.
- `CascadeToStash = 1`: Atomically remove dependent parts and return them to the stash (fails if stash lacks capacity).
