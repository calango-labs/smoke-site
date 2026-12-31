---
title: "InventoryTransaction"
description: "Stages an inventory mutation on a value copy before publishing the result."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/InventoryTransaction.cs)

Stages an inventory mutation on a value copy before publishing the result.

```csharp
public static class InventoryTransaction
```

## Methods

```csharp
public static bool TryApply<TState, TInputs>(ref TState state, in TInputs inputs, InventoryTransaction.Operation<TState, TInputs> operation) where TState : struct where TInputs : allows ref struct
```
