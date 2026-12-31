---
title: "EquipmentUpgradeTracker"
description: "Tracks permanent upgrade levels over an UpgradeGraph, coordinates preview + commit with balance revalidation and ModularEquipmentAssembly integration, and serializes by stable IDs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/EquipmentUpgrades.cs)

Tracks permanent upgrade levels over an [`UpgradeGraph`](/reference/smoke-inventory/upgradegraph/), coordinates preview + commit with balance revalidation and [`ModularEquipmentAssembly`](/reference/smoke-inventory/modularequipmentassembly/) integration, and serializes by stable IDs.

```csharp
public sealed class EquipmentUpgradeTracker : ISaveParticipant
```

## Constructors

```csharp
public EquipmentUpgradeTracker(UpgradeGraph graph, string saveSectionId = "equipment.upgrades")
```

## Properties

### SectionId

```csharp
public string SectionId { get; }
```

Stable identifier used to match this section on load (e.g., "player.inventory", "world.chunks").

### SchemaVersion

```csharp
public uint SchemaVersion { get; }
```

Schema version of this section's binary payload.

Signatures without a description:

```csharp
public UpgradeGraph Graph { get; }
public uint Revision { get; }
```

## Methods

### TryCommitUpgrade(in UpgradePreview, ref int, ModularEquipmentAssembly?)

```csharp
public bool TryCommitUpgrade(in UpgradePreview preview, ref int balance, ModularEquipmentAssembly? assembly = null)
```

Revalidates preview revision, balance, and prerequisites before mutating state. Rejects stale previews and repeated commits; leaves balance and assembly untouched on failure.

### ApplyToAssembly(ModularEquipmentAssembly)

```csharp
public void ApplyToAssembly(ModularEquipmentAssembly assembly)
```

Synchronizes all permanent upgrade modifiers onto `assembly`.

Signatures without a description:

```csharp
public int GetLevel(string nodeId)
public UpgradePreview PreviewUpgrade(string nodeId, int currentBalance, ModularEquipmentAssembly? assembly = null)
public void WriteState(BinaryWriter writer)
public void ReadState(BinaryReader reader, uint schemaVersion)
```

## Related types

[`ModularEquipmentAssembly`](/reference/smoke-inventory/modularequipmentassembly/), [`UpgradeGraph`](/reference/smoke-inventory/upgradegraph/), [`UpgradePreview`](/reference/smoke-inventory/upgradepreview/), [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/)
