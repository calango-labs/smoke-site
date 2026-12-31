---
title: "GridInventory<TDefinition>"
description: "Value-type 2D item storage with inline cells, stack limits and mass accounting."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/GridInventory.cs)

Value-type 2D item storage with inline cells, stack limits and mass accounting. Definition spans are indexed by [`ItemId.Value`](/reference/smoke-inventory/itemid/).

```csharp
public struct GridInventory<TDefinition> where TDefinition : struct, IGridItemDefinition
```

## Fields

```csharp
public const int MaxWidth = 12
public const int MaxHeight = 12
public const int MaxCells = 144
public const int MaxEntries = 96
```

## Properties

```csharp
public readonly ItemId ContainerItemId { get; }
public readonly byte Width { get; }
public readonly byte Height { get; }
public readonly float TareMassKg { get; }
public readonly float MaxCarryMassKg { get; }
public readonly float ContentsMassKg { get; }
public readonly byte EntryCount { get; }
public readonly byte OccupiedCellCount { get; }
public readonly bool IsInitialized { get; }
public readonly float TotalMassKg { get; }
public readonly int TotalCells { get; }
public readonly int FreeCells { get; }
public static GridInventory<TDefinition> Empty { get; }
```

## Methods

### TryTransferTo(byte, ref GridInventory&lt;TDefinition>, in TDefinition, out byte)

```csharp
public bool TryTransferTo(byte sourceIndex, ref GridInventory<TDefinition> destination, in TDefinition definition, out byte targetIndex)
```

Moves a complete placement to another grid when its capacity permits.

### TryRotatePlacement(byte)

```csharp
public bool TryRotatePlacement(byte placementIndex)
```

Rotates an existing placement by 90 degrees in place if its item is rotatable and the rotated footprint fits without overlap.

### CanPlaceExistingAt(byte, int, int, bool)

```csharp
public readonly bool CanPlaceExistingAt(byte placementIndex, int targetX, int targetY, bool rotated)
```

Checks whether an existing placement fits at (`targetX`, `targetY`) with the requested rotation.

### TryMovePlacement(byte, byte, byte, bool)

```csharp
public bool TryMovePlacement(byte placementIndex, byte targetX, byte targetY, bool rotated)
```

Atomically moves and optionally rotates an existing placement to a new grid position.

### TryAutoSort(ReadOnlySpan&lt;TDefinition>)

```csharp
public bool TryAutoSort(ReadOnlySpan<TDefinition> definitions)
```

Deterministic auto-organizer: merges partial stacks, groups items by category and footprint area (largest first), and repacks cleanly from top-left without heap allocations. Leaves the grid untouched if repacking fails for any reason.

### CanMergeInto(byte, ItemId, ReadOnlySpan&lt;TDefinition>)

```csharp
public readonly bool CanMergeInto(byte targetIndex, ItemId itemId, ReadOnlySpan<TDefinition> definitions)
```

Returns true when `itemId` can stack into `targetIndex` without exceeding [`IGridItemDefinition.MaxStack`](/reference/smoke-inventory/igriditemdefinition/).

### TryMergeStacks(byte, byte, ReadOnlySpan&lt;TDefinition>)

```csharp
public bool TryMergeStacks(byte sourceIndex, byte targetIndex, ReadOnlySpan<TDefinition> definitions)
```

Merges as many units as fit (up to [`IGridItemDefinition.MaxStack`](/reference/smoke-inventory/igriditemdefinition/)) from `sourceIndex` into `targetIndex`.

### TryTopUpPlacement(byte, in TDefinition, ushort, float, out ushort)

```csharp
public bool TryTopUpPlacement(byte targetIndex, in TDefinition def, ushort incomingQuantity, float incomingCondition, out ushort remainder)
```

Tops up an existing stackable placement with incoming units, returning any overflow in `remainder`.

### TrySplitPlacement(byte, ReadOnlySpan&lt;TDefinition>, out byte)

```csharp
public bool TrySplitPlacement(byte placementIndex, ReadOnlySpan<TDefinition> definitions, out byte newPlacementIndex)
```

Splits a stack of 2+ items in half (e.g. 10 -> 5 + 5), placing the split half into the first free grid cell.

Signatures without a description:

```csharp
public static GridInventory<TDefinition> Create(ItemId containerItemId, byte width, byte height, float tareMassKg, float maxCarryMassKg)
public readonly bool CanPlaceAt(int x, int y, byte itemWidth, byte itemHeight, float additionalMassKg)
public bool TryPlaceAt(in TDefinition definition, ushort quantity, float condition, byte x, byte y, bool rotated, out byte placementIndex)
public bool TryAutoInsert(in TDefinition definition, ushort quantity, float condition, out byte placementIndex)
public bool TryRemove(byte placementIndex, out GridItemPlacement removed)
public readonly bool TryGetAtCell(int x, int y, out byte placementIndex, out GridItemPlacement placement)
public readonly bool TryGetPlacement(byte placementIndex, out GridItemPlacement placement)
public readonly int CountItem(ItemId itemId)
public int ConsumeItem(ItemId itemId, int maxQuantity, in TDefinition definition)
public readonly bool TryFindFirstItem(ItemId itemId, out byte placementIndex, out GridItemPlacement placement)
public bool TryUpdateCondition(byte placementIndex, float newCondition)
public bool TryMovePlacement(byte placementIndex, byte targetX, byte targetY)
public bool TryCombinePlacements(byte placementIndexA, byte placementIndexB, ReadOnlySpan<ItemCombinationRecipe> recipes, ReadOnlySpan<TDefinition> definitions, out byte resultPlacementIndex)
public readonly int CopyOccupiedPlacements(Span<GridItemPlacement> destination)
public static GridInventory<TDefinition> Restore(ItemId containerItemId, byte width, byte height, float tareMassKg, float maxCarryMassKg, ReadOnlySpan<GridItemPlacement> placements)
```

## Related types

[`GridItemPlacement`](/reference/smoke-inventory/griditemplacement/), [`ItemCombinationRecipe`](/reference/smoke-inventory/itemcombinationrecipe/), [`ItemId`](/reference/smoke-inventory/itemid/)
