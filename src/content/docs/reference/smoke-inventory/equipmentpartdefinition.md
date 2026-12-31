---
title: "EquipmentPartDefinition"
description: "Immutable definition of a modular equipment part."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ModularEquipment.cs)

Immutable definition of a modular equipment part.

```csharp
public sealed class EquipmentPartDefinition
```

## Constructors

```csharp
public EquipmentPartDefinition(string partId, int category, ReadOnlySpan<EquipmentAttributeModifier> modifiers, ReadOnlySpan<string> mutuallyExclusivePartIds = default, ReadOnlySpan<string> requiredPartIds = default, ReadOnlySpan<string> providedSlotIds = default, Matrix4x4? localTransform = null)
```

## Properties

```csharp
public string PartId { get; }
public int Category { get; }
public EquipmentAttributeModifier[] Modifiers { get; }
public string[] MutuallyExclusivePartIds { get; }
public string[] RequiredPartIds { get; }
public string[] ProvidedSlotIds { get; }
public Matrix4x4 LocalTransform { get; }
```

## Related types

[`EquipmentAttributeModifier`](/reference/smoke-inventory/equipmentattributemodifier/)
