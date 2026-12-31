---
title: "ItemCombinationRecipe"
description: "Symmetric crafting combination recipe usable directly inside a 2D inventory grid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/GridInventory.cs)

Symmetric crafting combination recipe usable directly inside a 2D inventory grid.

```csharp
public readonly struct ItemCombinationRecipe
```

## Constructors

```csharp
public ItemCombinationRecipe(ItemId inputA, ItemId inputB, ItemId outputItemId, ushort outputQuantity = 1)
```

## Properties

```csharp
public ItemId InputA { get; }
public ItemId InputB { get; }
public ItemId OutputItemId { get; }
public ushort OutputQuantity { get; }
```

## Related types

[`ItemId`](/reference/smoke-inventory/itemid/)
