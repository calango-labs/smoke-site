---
title: "UpgradeNodeDefinition"
description: "Immutable definition of one permanent upgrade node in an UpgradeGraph."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/EquipmentUpgrades.cs)

Immutable definition of one permanent upgrade node in an [`UpgradeGraph`](/reference/smoke-inventory/upgradegraph/).

```csharp
public sealed class UpgradeNodeDefinition
```

## Constructors

```csharp
public UpgradeNodeDefinition(string nodeId, int maxLevel, ReadOnlySpan<int> levelCosts, ReadOnlySpan<EquipmentAttributeModifier> perLevelModifiers, ReadOnlySpan<string> prerequisiteNodeIds = default)
```

## Properties

```csharp
public string NodeId { get; }
public int MaxLevel { get; }
public int[] LevelCosts { get; }
public EquipmentAttributeModifier[] PerLevelModifiers { get; }
public string[] PrerequisiteNodeIds { get; }
```

## Related types

[`EquipmentAttributeModifier`](/reference/smoke-inventory/equipmentattributemodifier/)
