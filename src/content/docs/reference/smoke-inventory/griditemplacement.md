---
title: "GridItemPlacement"
description: "Snapshot of a single item placement inside a 2D inventory grid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/GridInventory.cs)

Snapshot of a single item placement inside a 2D inventory grid.

```csharp
public readonly struct GridItemPlacement
```

## Constructors

```csharp
public GridItemPlacement(ItemStack stack, float stackMassKg, byte x, byte y, byte width, byte height, bool rotated, bool isOccupied, bool isRotatable = false)
```

## Properties

### IsRotatable

```csharp
public bool IsRotatable { get; }
```

Whether the item definition allows 90 degree rotation.

Signatures without a description:

```csharp
public ItemStack Stack { get; }
public float StackMassKg { get; }
public byte X { get; }
public byte Y { get; }
public byte Width { get; }
public byte Height { get; }
public bool Rotated { get; }
public bool IsOccupied { get; }
```

## Related types

[`ItemStack`](/reference/smoke-inventory/itemstack/)
