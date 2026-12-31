---
title: "IGridItemDefinition"
description: "Storage data supplied by a game's item definition."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/IGridItemDefinition.cs)

Storage data supplied by a game's item definition.

```csharp
public interface IGridItemDefinition
```

## Properties

### SortRank

```csharp
int SortRank { get; }
```

Non-negative category priority used before footprint when organizing storage.

Signatures without a description:

```csharp
ItemId Id { get; }
byte GridWidth { get; }
byte GridHeight { get; }
int CellArea { get; }
ushort MaxStack { get; }
bool IsRotatable { get; }
bool IsStackable { get; }
bool CanStoreInGrid { get; }
```

## Methods

```csharp
(byte Width, byte Height) GetFootprint(bool rotated)
float CalculateStackMassKg(ushort quantity)
```

## Related types

[`ItemId`](/reference/smoke-inventory/itemid/)
