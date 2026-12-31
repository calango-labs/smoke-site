---
title: "ContainerAccessProfile"
description: "Immutable ergonomic timing and vulnerability profile for accessing a container tier."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ContainerAccessController.cs)

Immutable ergonomic timing and vulnerability profile for accessing a container tier.

```csharp
public readonly struct ContainerAccessProfile
```

## Constructors

```csharp
public ContainerAccessProfile(InventoryContainerTier tier, float accessDurationSeconds, bool allowsSprint, bool requiresDisarm, float movementSpeedScale)
```

## Properties

```csharp
public InventoryContainerTier Tier { get; }
public float AccessDurationSeconds { get; }
public bool AllowsSprint { get; }
public bool RequiresDisarm { get; }
public float MovementSpeedScale { get; }
```

## Methods

### BodyHolsterQuick(float)

```csharp
public static ContainerAccessProfile BodyHolsterQuick(float durationSeconds = 0.3)
```

Immediate body holster/pocket access (0.20–0.50 s) usable while sprinting without disarming.

### BackpackRummage(float, float)

```csharp
public static ContainerAccessProfile BackpackRummage(float durationSeconds = 2.1, float movementSpeedScale = 0.35)
```

Full disarm and backpack-opening transition (1.80–2.50 s) causing spatial vulnerability.

## Related types

[`InventoryContainerTier`](/reference/smoke-inventory/inventorycontainertier/)
