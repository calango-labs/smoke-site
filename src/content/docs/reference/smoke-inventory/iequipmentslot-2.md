---
title: "IEquipmentSlot<TSlot, TDefinition>"
description: "Defines the item acceptance rule for an equipment slot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Inventory/IEquipmentSlot.cs)

Defines the item acceptance rule for an equipment slot.

```csharp
public interface IEquipmentSlot<TSlot, TDefinition> where TSlot : struct, Enum where TDefinition : struct
```

## Properties

```csharp
TSlot SlotKind { get; }
```

## Methods

```csharp
bool CanAccept(in TDefinition definition)
```
