---
title: "AttackTiming"
description: "Tracks the anticipation and recovery phases of an attack."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Combat/AttackTiming.cs)

Tracks the anticipation and recovery phases of an attack. Drive animation from each phase's remaining and total time.

```csharp
public struct AttackTiming
```

## Properties

### IsPreparing

```csharp
public readonly bool IsPreparing { get; }
```

Whether the attack is still being anticipated.

### IsRecovering

```csharp
public readonly bool IsRecovering { get; }
```

Whether the attacker is still recovering.

### WindupRemainingSeconds

```csharp
public readonly float WindupRemainingSeconds { get; }
```

Time left before the attack lands, or 0 when it is not being prepared.

### WindupTotalSeconds

```csharp
public readonly float WindupTotalSeconds { get; }
```

Length given to the last [`AttackTiming.Begin`](/reference/smoke-combat/attacktiming/). It is kept after the phase ends.

### RecoveryRemainingSeconds

```csharp
public readonly float RecoveryRemainingSeconds { get; }
```

Time left in the recovery, or 0 when there is none.

### RecoveryTotalSeconds

```csharp
public readonly float RecoveryTotalSeconds { get; }
```

Length of the last recovery, including one started by [`AttackTiming.Interrupt`](/reference/smoke-combat/attacktiming/). It is kept after the phase ends.

## Methods

### Begin(float)

```csharp
public void Begin(float seconds)
```

Starts the anticipation phase.

### AdvanceWindup(float)

```csharp
public bool AdvanceWindup(float seconds)
```

Advances the anticipation. Returns true once it has ended.

### Recover(float)

```csharp
public void Recover(float seconds)
```

Starts the recovery phase.

### AdvanceRecovery(float)

```csharp
public void AdvanceRecovery(float seconds)
```

Advances the recovery.

### Interrupt(float, float)

```csharp
public bool Interrupt(float deltaSeconds, float interruptedRecoverySeconds)
```

Cancels an anticipation and starts the given recovery. Without one, advances the current recovery and returns false.
