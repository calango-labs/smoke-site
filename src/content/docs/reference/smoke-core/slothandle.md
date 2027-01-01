---
title: "SlotHandle"
description: "Generational handle identifying a live slot in a GenerationalSlotPool."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](/source/src/Smoke.Core/GenerationalSlotPool.cs)

Generational handle identifying a live slot in a [`GenerationalSlotPool`](/reference/smoke-core/generationalslotpool/).

```csharp
public readonly struct SlotHandle : IEquatable<SlotHandle>
```

## Constructors

### SlotHandle(int, uint)

```csharp
public SlotHandle(int Index, uint Generation)
```

Generational handle identifying a live slot in a [`GenerationalSlotPool`](/reference/smoke-core/generationalslotpool/).

## Properties

```csharp
public int Index { get; init; }
public uint Generation { get; init; }
public static SlotHandle Invalid { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(SlotHandle left, SlotHandle right)
public static bool operator ==(SlotHandle left, SlotHandle right)
```
