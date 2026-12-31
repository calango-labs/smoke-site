---
title: "EquipmentCatalog"
description: "Immutable, validated catalog of equipment slots and compatible parts."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ModularEquipment.cs)

Immutable, validated catalog of equipment slots and compatible parts. Validates unique IDs, missing references, slot-provider cycles, and maximum attachment depth upfront.

```csharp
public sealed class EquipmentCatalog
```

## Constructors

```csharp
public EquipmentCatalog(ReadOnlySpan<EquipmentSlotDefinition> slots, ReadOnlySpan<EquipmentPartDefinition> parts, int maxAttachmentDepth = 8)
```

## Fields

```csharp
public const int DefaultMaxAttachmentDepth = 8
```

## Properties

```csharp
public int MaxAttachmentDepth { get; }
public ReadOnlySpan<EquipmentSlotDefinition> Slots { get; }
public ReadOnlySpan<EquipmentPartDefinition> Parts { get; }
```

## Methods

```csharp
public bool TryGetSlot(string slotId, out EquipmentSlotDefinition slot)
public bool TryGetPart(string partId, out EquipmentPartDefinition? part)
```

## Related types

[`EquipmentPartDefinition`](/reference/smoke-inventory/equipmentpartdefinition/), [`EquipmentSlotDefinition`](/reference/smoke-inventory/equipmentslotdefinition/)
