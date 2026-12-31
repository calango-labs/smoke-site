---
title: "ActionReservationPool"
description: "Opt-in, fixed-capacity, allocation-free (after construction) coordinator for limited-concurrency agent actions against targets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/ActionReservationPool.cs)

Opt-in, fixed-capacity, allocation-free (after construction) coordinator for limited-concurrency agent actions against targets. Enforces per-target capacity, unique-agent-per-target reservations, deterministic [`SimulationTime`](/reference/smoke-core/simulationtime/) expiration, generational handle validation, and bounded memory without encoding attack selection, priority classes, or game-specific combat rules.

```csharp
public sealed class ActionReservationPool
```

## Constructors

```csharp
public ActionReservationPool(int maxTargets = 16, int maxReservationsPerTarget = 8)
```

## Properties

```csharp
public int MaxTargets { get; }
public int MaxReservationsPerTarget { get; }
```

## Methods

### RegisterTarget(long, int)

```csharp
public bool RegisterTarget(long targetId, int capacity)
```

Registers a target with an explicit concurrent action capacity (0 is allowed and admits no reservations).

### UnregisterTarget(long)

```csharp
public bool UnregisterTarget(long targetId)
```

Unregisters a target and invalidates all active reservations against it.

### SetTargetCapacity(long, int)

```csharp
public bool SetTargetCapacity(long targetId, int capacity)
```

Updates the concurrent capacity of a registered target without cancelling existing reservations.

### TryAcquire(long, long, SimulationTime, long, out ActionReservationHandle)

```csharp
public bool TryAcquire(long targetId, long agentId, SimulationTime now, long durationMicroseconds, out ActionReservationHandle handle)
```

Attempts to acquire an expiring reservation on `targetId` for `agentId`. Rejects duplicate reservations by the same agent on the same target and automatically reclaims expired slots.

### TryRenew(ActionReservationHandle, SimulationTime, long)

```csharp
public bool TryRenew(ActionReservationHandle handle, SimulationTime now, long durationMicroseconds)
```

Renews an active, non-expired reservation for an additional `durationMicroseconds` from `now`.

### TryRelease(ActionReservationHandle)

```csharp
public bool TryRelease(ActionReservationHandle handle)
```

Releases a live reservation and invalidates its handle. Repeated or stale releases return `false`.

### IsActive(ActionReservationHandle, SimulationTime)

```csharp
public bool IsActive(ActionReservationHandle handle, SimulationTime now)
```

Returns `true` if `handle` refers to a live, non-expired reservation at `now`.

### RemoveAgent(long)

```csharp
public int RemoveAgent(long agentId)
```

Releases all reservations currently held by `agentId` across all registered targets.

### PruneExpired(SimulationTime)

```csharp
public int PruneExpired(SimulationTime now)
```

Deterministically prunes all reservations expired at or before `now`.

### GetActiveCount(long, SimulationTime)

```csharp
public int GetActiveCount(long targetId, SimulationTime now)
```

Returns the number of non-expired active reservations on `targetId` at `now`.

### Clear()

```csharp
public void Clear()
```

Clears all targets and invalidates all outstanding handles.

## Related types

[`ActionReservationHandle`](/reference/smoke-ai/actionreservationhandle/), [`SimulationTime`](/reference/smoke-core/simulationtime/)
