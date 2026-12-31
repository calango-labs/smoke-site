---
title: "ContainerAccessState"
description: "Zero-allocation snapshot of an ongoing, completed, or cancelled container access transition."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ContainerAccessController.cs)

Zero-allocation snapshot of an ongoing, completed, or cancelled container access transition.

```csharp
public readonly struct ContainerAccessState
```

## Constructors

```csharp
public ContainerAccessState(bool isActive, ContainerAccessPhase phase, InventoryContainerTier tier, int actionTag, float elapsedSeconds, float durationSeconds, bool allowsSprint, bool requiresDisarm, float movementSpeedScale)
```

## Properties

```csharp
public bool IsActive { get; }
public ContainerAccessPhase Phase { get; }
public InventoryContainerTier Tier { get; }
public int ActionTag { get; }
public float ElapsedSeconds { get; }
public float DurationSeconds { get; }
public bool AllowsSprint { get; }
public bool RequiresDisarm { get; }
public float MovementSpeedScale { get; }
public float Progress01 { get; }
public bool IsSpatiallyVulnerable { get; }
public static ContainerAccessState Idle { get; }
```

## Related types

[`ContainerAccessPhase`](/reference/smoke-inventory/containeraccessphase/), [`InventoryContainerTier`](/reference/smoke-inventory/inventorycontainertier/)
