---
title: "GenerationalSlotPool"
description: "Fixed-capacity, zero-allocation generational slot pool with dense active-index iteration."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/GenerationalSlotPool.cs)

Fixed-capacity, zero-allocation generational slot pool with dense active-index iteration. Decouples logical entity/agent handles from dense SoA storage indices without requiring a full ECS.

```csharp
public sealed class GenerationalSlotPool
```

## Constructors

```csharp
public GenerationalSlotPool(int capacity)
```

## Properties

### ActiveSlots

```csharp
public ReadOnlySpan<int> ActiveSlots { get; }
```

Dense span of currently allocated slot indices for cache-friendly iteration.

Signatures without a description:

```csharp
public int Capacity { get; }
public int ActiveCount { get; }
public int AvailableCount { get; }
```

## Methods

```csharp
public bool IsAlive(SlotHandle handle)
public bool TryAllocate(out SlotHandle handle)
public bool Release(SlotHandle handle)
public void Reset()
```

## Related types

[`SlotHandle`](/reference/smoke-world/slothandle/)
