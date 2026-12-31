---
title: "ItemId"
description: "Compact, Native AOT-safe item identifier (0 = empty/invalid)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ItemStack.cs)

Compact, Native AOT-safe item identifier (0 = empty/invalid).

```csharp
public readonly struct ItemId : IEquatable<ItemId>
```

## Constructors

### ItemId(ushort)

```csharp
public ItemId(ushort Value)
```

Compact, Native AOT-safe item identifier (0 = empty/invalid).

## Properties

```csharp
public ushort Value { get; init; }
public static ItemId None { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(ItemId left, ItemId right)
public static bool operator ==(ItemId left, ItemId right)
```
