---
title: "DroppedItem"
description: "A stable item stack placed in the world until pickup."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/DroppedItem.cs)

A stable item stack placed in the world until pickup.

```csharp
public readonly struct DroppedItem : IEquatable<DroppedItem>
```

## Constructors

### DroppedItem(uint, ItemStack, Vector3, float, uint)

```csharp
public DroppedItem(uint EntityId, ItemStack Stack, Vector3 WorldPosition, float YawRadians, uint DroppedAtTick)
```

A stable item stack placed in the world until pickup.

## Properties

```csharp
public uint EntityId { get; init; }
public ItemStack Stack { get; init; }
public Vector3 WorldPosition { get; init; }
public float YawRadians { get; init; }
public uint DroppedAtTick { get; init; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(DroppedItem left, DroppedItem right)
public static bool operator ==(DroppedItem left, DroppedItem right)
```

## Related types

[`ItemStack`](/reference/smoke-inventory/itemstack/)
