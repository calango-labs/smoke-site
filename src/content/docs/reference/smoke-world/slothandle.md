---
title: "SlotHandle"
description: "Generational handle identifying a live slot in a GenerationalSlotPool."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/GenerationalSlotPool.cs)

Generational handle identifying a live slot in a [`GenerationalSlotPool`](/reference/smoke-world/generationalslotpool/).

```csharp
public readonly struct SlotHandle : IEquatable<SlotHandle>
```

## Constructors

### SlotHandle(int, uint)

```csharp
public SlotHandle(int Index, uint Generation)
```

Generational handle identifying a live slot in a [`GenerationalSlotPool`](/reference/smoke-world/generationalslotpool/).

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
