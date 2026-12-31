---
title: "ActionReservationHandle"
description: "Generational handle identifying an active action reservation in an ActionReservationPool."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/AI/ActionReservationPool.cs)

Generational handle identifying an active action reservation in an [`ActionReservationPool`](/reference/smoke-ai/actionreservationpool/).

```csharp
public readonly struct ActionReservationHandle : IEquatable<ActionReservationHandle>
```

## Constructors

### ActionReservationHandle(int, int, uint, uint)

```csharp
public ActionReservationHandle(int TargetSlot, int ReservationSlot, uint TargetGeneration, uint ReservationGeneration)
```

Generational handle identifying an active action reservation in an [`ActionReservationPool`](/reference/smoke-ai/actionreservationpool/).

## Properties

```csharp
public int TargetSlot { get; init; }
public int ReservationSlot { get; init; }
public uint TargetGeneration { get; init; }
public uint ReservationGeneration { get; init; }
public bool IsValid { get; }
public static ActionReservationHandle Invalid { get; }
```

## Operators

```csharp
public static bool operator !=(ActionReservationHandle left, ActionReservationHandle right)
public static bool operator ==(ActionReservationHandle left, ActionReservationHandle right)
```
