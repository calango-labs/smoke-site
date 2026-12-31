---
title: "EquipmentPreview"
description: "Non-mutating preview of a proposed equipment change."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ModularEquipment.cs)

Non-mutating preview of a proposed equipment change.

```csharp
public readonly struct EquipmentPreview : IEquatable<EquipmentPreview>
```

## Constructors

### EquipmentPreview(bool, string?, string, string?, uint, IReadOnlyDictionary&lt;int, double>)

```csharp
public EquipmentPreview(bool IsValid, string? FailureReason, string SlotId, string? PartId, uint ExpectedRevision, IReadOnlyDictionary<int, double> ResultingAttributes)
```

Non-mutating preview of a proposed equipment change.

## Properties

```csharp
public bool IsValid { get; init; }
public string? FailureReason { get; init; }
public string SlotId { get; init; }
public string? PartId { get; init; }
public uint ExpectedRevision { get; init; }
public IReadOnlyDictionary<int, double> ResultingAttributes { get; init; }
```

## Operators

```csharp
public static bool operator !=(EquipmentPreview left, EquipmentPreview right)
public static bool operator ==(EquipmentPreview left, EquipmentPreview right)
```
