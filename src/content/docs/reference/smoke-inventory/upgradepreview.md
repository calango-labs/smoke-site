---
title: "UpgradePreview"
description: "Non-mutating preview of applying one level of a permanent upgrade."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/EquipmentUpgrades.cs)

Non-mutating preview of applying one level of a permanent upgrade.

```csharp
public readonly struct UpgradePreview : IEquatable<UpgradePreview>
```

## Constructors

### UpgradePreview(bool, string?, string, int, int, uint, IReadOnlyDictionary&lt;int, double>)

```csharp
public UpgradePreview(bool IsValid, string? FailureReason, string NodeId, int TargetLevel, int Cost, uint ExpectedRevision, IReadOnlyDictionary<int, double> ResultingAttributes)
```

Non-mutating preview of applying one level of a permanent upgrade.

## Properties

```csharp
public bool IsValid { get; init; }
public string? FailureReason { get; init; }
public string NodeId { get; init; }
public int TargetLevel { get; init; }
public int Cost { get; init; }
public uint ExpectedRevision { get; init; }
public IReadOnlyDictionary<int, double> ResultingAttributes { get; init; }
```

## Operators

```csharp
public static bool operator !=(UpgradePreview left, UpgradePreview right)
public static bool operator ==(UpgradePreview left, UpgradePreview right)
```
