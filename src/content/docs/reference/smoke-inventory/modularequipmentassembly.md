---
title: "ModularEquipmentAssembly"
description: "Per-instance modular equipment state over an immutable EquipmentCatalog."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ModularEquipment.cs)

Per-instance modular equipment state over an immutable [`EquipmentCatalog`](/reference/smoke-inventory/equipmentcatalog/). Composes [`AttributeModifierSet`](/reference/smoke-simulation/attributemodifierset/) for deterministic, drift-free attribute resolution and supports non-mutating previews, transactional install/swap/remove, chained 3D attachment transforms, permanent upgrade modifier integration, and checkpoint serialization by stable IDs.

```csharp
public sealed class ModularEquipmentAssembly : ISaveParticipant
```

## Constructors

```csharp
public ModularEquipmentAssembly(EquipmentCatalog catalog, ReadOnlySpan<AttributeDefinition> baseAttributes, string saveSectionId = "equipment.assembly")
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
public EquipmentCatalog Catalog { get; }
public uint Revision { get; }
public int InstalledCount { get; }
```

## Methods

### PreviewInstall(string, string)

```csharp
public EquipmentPreview PreviewInstall(string slotId, string partId)
```

Computes a non-mutating preview of installing `partId` into `slotId`.

### TryCommitInstall(in EquipmentPreview, EquipmentStash?, DependentRemovalPolicy)

```csharp
public bool TryCommitInstall(in EquipmentPreview preview, EquipmentStash? stash = null, DependentRemovalPolicy dependentPolicy = DependentRemovalPolicy.RejectIfDependentsPresent)
```

Atomically commits a validated `preview`, verifying revision freshness and stash capacity. If the stash lacks the incoming part or cannot hold displaced parts, the entire operation fails with zero mutation.

### TryRemove(string, EquipmentStash?, DependentRemovalPolicy)

```csharp
public bool TryRemove(string slotId, EquipmentStash? stash = null, DependentRemovalPolicy dependentPolicy = DependentRemovalPolicy.RejectIfDependentsPresent)
```

Atomically removes the part installed in `slotId`.

### ResolveWorldTransforms(in Matrix4x4, Span&lt;ResolvedAttachmentTransform>)

```csharp
public int ResolveWorldTransforms(in Matrix4x4 parentWorldMatrix, Span<ResolvedAttachmentTransform> output)
```

Resolves chained 3D world transforms for all installed parts relative to `parentWorldMatrix` (including parent rotation and scale, and parts without sockets).

Signatures without a description:

```csharp
public bool TryGetInstalledPart(string slotId, out string? partId)
public double EvaluateAttribute(int attributeId)
public bool IsSlotAvailable(string slotId)
public bool IsPartInstalled(string partId)
public void WriteState(BinaryWriter writer)
public void ReadState(BinaryReader reader, uint schemaVersion)
```

## Related types

[`DependentRemovalPolicy`](/reference/smoke-inventory/dependentremovalpolicy/), [`EquipmentCatalog`](/reference/smoke-inventory/equipmentcatalog/), [`EquipmentPreview`](/reference/smoke-inventory/equipmentpreview/), [`EquipmentStash`](/reference/smoke-inventory/equipmentstash/), [`ResolvedAttachmentTransform`](/reference/smoke-inventory/resolvedattachmenttransform/), [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/), [`AttributeDefinition`](/reference/smoke-simulation/attributedefinition/)
