---
title: Smoke.Inventory
description: "Public types in Smoke.Inventory: 31."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`ContainerAccessController`](/reference/smoke-inventory/containeraccesscontroller/) (struct): Allocation-free state machine governing timed container reach transitions (fast body holsters vs.
- [`ContainerAccessPhase`](/reference/smoke-inventory/containeraccessphase/) (enum): Lifecycle phase of an active container access transition.
- [`ContainerAccessProfile`](/reference/smoke-inventory/containeraccessprofile/) (struct): Immutable ergonomic timing and vulnerability profile for accessing a container tier.
- [`ContainerAccessState`](/reference/smoke-inventory/containeraccessstate/) (struct): Zero-allocation snapshot of an ongoing, completed, or cancelled container access transition.
- [`DependentRemovalPolicy`](/reference/smoke-inventory/dependentremovalpolicy/) (enum): Policy when attempting to remove a part that provides a sub-slot currently occupied by dependent parts.
- [`DroppedContainerBody`](/reference/smoke-inventory/droppedcontainerbody/) (struct): Allocation-free lifecycle wrapper managing a PhysicsWorld dynamic rigid body for a quick-dropped container or backpack until picked up, replaced, or disposed.
- [`DroppedItem`](/reference/smoke-inventory/droppeditem/) (struct): A stable item stack placed in the world until pickup.
- [`EquipmentAttributeModifier`](/reference/smoke-inventory/equipmentattributemodifier/) (struct): Immutable attribute modifier contributed by an equipment part or upgrade.
- [`EquipmentCatalog`](/reference/smoke-inventory/equipmentcatalog/) (class): Immutable, validated catalog of equipment slots and compatible parts.
- [`EquipmentPartDefinition`](/reference/smoke-inventory/equipmentpartdefinition/) (class): Immutable definition of a modular equipment part.
- [`EquipmentPreview`](/reference/smoke-inventory/equipmentpreview/) (struct): Non-mutating preview of a proposed equipment change.
- [`EquipmentSlotDefinition`](/reference/smoke-inventory/equipmentslotdefinition/) (struct): Immutable definition of a typed equipment slot and its 3D socket placement.
- [`EquipmentStash`](/reference/smoke-inventory/equipmentstash/) (class): Bounded-capacity part stash for transactional equipment swaps.
- [`EquipmentUpgradeTracker`](/reference/smoke-inventory/equipmentupgradetracker/) (class): Tracks permanent upgrade levels over an UpgradeGraph, coordinates preview + commit with balance revalidation and ModularEquipmentAssembly integration, and serializes by stable IDs.
- [`GridInventory<TDefinition>`](/reference/smoke-inventory/gridinventory-1/) (struct): Value-type 2D item storage with inline cells, stack limits and mass accounting.
- [`GridItemPlacement`](/reference/smoke-inventory/griditemplacement/) (struct): Snapshot of a single item placement inside a 2D inventory grid.
- [`IEquipmentSlot<TSlot, TDefinition>`](/reference/smoke-inventory/iequipmentslot-2/) (interface): Defines the item acceptance rule for an equipment slot.
- [`IGridItemDefinition`](/reference/smoke-inventory/igriditemdefinition/) (interface): Storage data supplied by a game's item definition.
- [`InventoryContainerTier`](/reference/smoke-inventory/inventorycontainertier/) (enum): Physical storage tier governing draw speed, movement penalties, and sprint allowance.
- [`InventoryQuantity`](/reference/smoke-inventory/inventoryquantity/) (class): Computes the amount a destination can accept from a source.
- [`InventoryTransaction`](/reference/smoke-inventory/inventorytransaction/) (class): Stages an inventory mutation on a value copy before publishing the result.
- [`InventoryTransaction.Operation<TState, TInputs>`](/reference/smoke-inventory/inventorytransaction-operation-2/) (delegate)
- [`ItemCombinationRecipe`](/reference/smoke-inventory/itemcombinationrecipe/) (struct): Symmetric crafting combination recipe usable directly inside a 2D inventory grid.
- [`ItemDefinitionCatalog<TDefinition>`](/reference/smoke-inventory/itemdefinitioncatalog-1/) (struct): Dense, O(1), allocation-free lookup table for item definitions entries keyed by ItemId.
- [`ItemId`](/reference/smoke-inventory/itemid/) (struct): Compact, Native AOT-safe item identifier (0 = empty/invalid).
- [`ItemStack`](/reference/smoke-inventory/itemstack/) (struct): Value-type stack stored inside pockets, holsters, or backpack grid cells.
- [`ModularEquipmentAssembly`](/reference/smoke-inventory/modularequipmentassembly/) (class): Per-instance modular equipment state over an immutable EquipmentCatalog.
- [`ResolvedAttachmentTransform`](/reference/smoke-inventory/resolvedattachmenttransform/) (struct): Resolved 3D world transform for one installed equipment part.
- [`UpgradeGraph`](/reference/smoke-inventory/upgradegraph/) (class): Validated directed acyclic graph of permanent equipment upgrades.
- [`UpgradeNodeDefinition`](/reference/smoke-inventory/upgradenodedefinition/) (class): Immutable definition of one permanent upgrade node in an UpgradeGraph.
- [`UpgradePreview`](/reference/smoke-inventory/upgradepreview/) (struct): Non-mutating preview of applying one level of a permanent upgrade.
