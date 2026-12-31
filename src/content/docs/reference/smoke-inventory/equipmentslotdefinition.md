---
title: "EquipmentSlotDefinition"
description: "Immutable definition of a typed equipment slot and its 3D socket placement."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ModularEquipment.cs)

Immutable definition of a typed equipment slot and its 3D socket placement.

```csharp
public readonly struct EquipmentSlotDefinition : IEquatable<EquipmentSlotDefinition>
```

## Constructors

### EquipmentSlotDefinition(string, int, string?, Matrix4x4, string?, string?)

```csharp
public EquipmentSlotDefinition(string SlotId, int Category, string? SocketName, Matrix4x4 LocalSocketTransform, string? ParentSlotId = null, string? ProvidedByPartId = null)
```

Immutable definition of a typed equipment slot and its 3D socket placement.

## Properties

```csharp
public string SlotId { get; init; }
public int Category { get; init; }
public string? SocketName { get; init; }
public Matrix4x4 LocalSocketTransform { get; init; }
public string? ParentSlotId { get; init; }
public string? ProvidedByPartId { get; init; }
```

## Operators

```csharp
public static bool operator !=(EquipmentSlotDefinition left, EquipmentSlotDefinition right)
public static bool operator ==(EquipmentSlotDefinition left, EquipmentSlotDefinition right)
```
