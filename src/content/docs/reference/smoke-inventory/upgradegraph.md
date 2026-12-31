---
title: "UpgradeGraph"
description: "Validated directed acyclic graph of permanent equipment upgrades."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/EquipmentUpgrades.cs)

Validated directed acyclic graph of permanent equipment upgrades.

```csharp
public sealed class UpgradeGraph
```

## Constructors

```csharp
public UpgradeGraph(ReadOnlySpan<UpgradeNodeDefinition> nodes)
```

## Properties

```csharp
public ReadOnlySpan<UpgradeNodeDefinition> Nodes { get; }
```

## Methods

```csharp
public bool TryGetNode(string nodeId, out UpgradeNodeDefinition? node)
```

## Related types

[`UpgradeNodeDefinition`](/reference/smoke-inventory/upgradenodedefinition/)
