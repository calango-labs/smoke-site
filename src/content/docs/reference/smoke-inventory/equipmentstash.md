---
title: "EquipmentStash"
description: "Bounded-capacity part stash for transactional equipment swaps."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ModularEquipment.cs)

Bounded-capacity part stash for transactional equipment swaps.

```csharp
public sealed class EquipmentStash
```

## Constructors

```csharp
public EquipmentStash(int capacity)
```

## Properties

```csharp
public int Capacity { get; }
public int TotalItems { get; }
public int RemainingCapacity { get; }
```

## Methods

```csharp
public int GetCount(string partId)
public bool TryAdd(string partId, int quantity = 1)
public bool TryRemove(string partId, int quantity = 1)
```
