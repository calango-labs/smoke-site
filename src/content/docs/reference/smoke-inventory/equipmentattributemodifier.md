---
title: "EquipmentAttributeModifier"
description: "Immutable attribute modifier contributed by an equipment part or upgrade."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ModularEquipment.cs)

Immutable attribute modifier contributed by an equipment part or upgrade.

```csharp
public readonly struct EquipmentAttributeModifier : IEquatable<EquipmentAttributeModifier>
```

## Constructors

### EquipmentAttributeModifier(int, AttributeModifierOperation, double)

```csharp
public EquipmentAttributeModifier(int AttributeId, AttributeModifierOperation Operation, double Value)
```

Immutable attribute modifier contributed by an equipment part or upgrade.

## Properties

```csharp
public int AttributeId { get; init; }
public AttributeModifierOperation Operation { get; init; }
public double Value { get; init; }
```

## Operators

```csharp
public static bool operator !=(EquipmentAttributeModifier left, EquipmentAttributeModifier right)
public static bool operator ==(EquipmentAttributeModifier left, EquipmentAttributeModifier right)
```

## Related types

[`AttributeModifierOperation`](/reference/smoke-simulation/attributemodifieroperation/)
