---
title: "ItemDefinitionCatalog<TDefinition>"
description: "Dense, O(1), allocation-free lookup table for item definitions entries keyed by ItemId."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ItemDefinitionCatalog.cs)

Dense, O(1), allocation-free lookup table for item definitions entries keyed by [`ItemId`](/reference/smoke-inventory/itemid/).

```csharp
public readonly struct ItemDefinitionCatalog<TDefinition> where TDefinition : struct, IGridItemDefinition
```

## Properties

### RawEntries

```csharp
public ReadOnlySpan<TDefinition> RawEntries { get; }
```

Raw dense backing span indexed by [`ItemId.Value`](/reference/smoke-inventory/itemid/); entries with [`ItemId.IsValid`](/reference/smoke-inventory/itemid/) == false are empty slots.

Signatures without a description:

```csharp
public int Count { get; }
public TDefinition this[ItemId id] { get; }
```

## Methods

```csharp
public static ItemDefinitionCatalog<TDefinition> Create(ReadOnlySpan<TDefinition> definitions)
public bool TryGet(ItemId id, out TDefinition definition)
```

## Related types

[`ItemId`](/reference/smoke-inventory/itemid/)
