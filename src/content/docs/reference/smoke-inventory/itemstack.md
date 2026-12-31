---
title: "ItemStack"
description: "Value-type stack stored inside pockets, holsters, or backpack grid cells."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Inventory/ItemStack.cs)

Value-type stack stored inside pockets, holsters, or backpack grid cells.

```csharp
public readonly struct ItemStack
```

## Constructors

```csharp
public ItemStack(ItemId itemId, ushort quantity, float condition = 1)
```

## Properties

```csharp
public ItemId ItemId { get; }
public ushort Quantity { get; }
public float Condition { get; }
public bool IsEmpty { get; }
```

## Related types

[`ItemId`](/reference/smoke-inventory/itemid/)
