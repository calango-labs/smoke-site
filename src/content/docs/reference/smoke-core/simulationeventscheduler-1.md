---
title: "SimulationEventScheduler<TPayload>"
description: "Deterministic, allocation-free (once warmed) event scheduler operating on SimulationTime."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationEventScheduler.cs)

Deterministic, allocation-free (once warmed) event scheduler operating on [`SimulationTime`](/reference/smoke-core/simulationtime/). Ties at the same deadline are broken stably by ascending [`SimulationEventId`](/reference/smoke-core/simulationeventid/). Stores caller-defined data payloads without delegates so pending deadlines and IDs can be restored directly.

```csharp
public sealed class SimulationEventScheduler<TPayload>
```

## Constructors

```csharp
public SimulationEventScheduler(int initialCapacity = 16)
```

## Properties

```csharp
public int PendingCount { get; }
public ulong NextEventId { get; }
```

## Methods

### ScheduleOnce(SimulationTime, TPayload)

```csharp
public SimulationEventId ScheduleOnce(SimulationTime dueAt, TPayload payload)
```

Schedules a one-shot event at an explicit timeline deadline.

### ScheduleAfter(SimulationTime, SimulationTime, TPayload)

```csharp
public SimulationEventId ScheduleAfter(SimulationTime currentTime, SimulationTime delay, TPayload payload)
```

Schedules a one-shot event at `currentTime` + `delay`.

### ScheduleRecurring(SimulationTime, SimulationTime, TPayload, SimulationEventBacklogPolicy)

```csharp
public SimulationEventId ScheduleRecurring(SimulationTime firstDueAt, SimulationTime interval, TPayload payload, SimulationEventBacklogPolicy backlogPolicy = SimulationEventBacklogPolicy.FireAll)
```

Schedules a recurring event starting at `firstDueAt` with a strictly positive `interval`.

### ScheduleRecurringAfter(SimulationTime, SimulationTime, SimulationTime, TPayload, SimulationEventBacklogPolicy)

```csharp
public SimulationEventId ScheduleRecurringAfter(SimulationTime currentTime, SimulationTime initialDelay, SimulationTime interval, TPayload payload, SimulationEventBacklogPolicy backlogPolicy = SimulationEventBacklogPolicy.FireAll)
```

Schedules a recurring event starting at `currentTime` + `initialDelay`.

### Cancel(SimulationEventId)

```csharp
public bool Cancel(SimulationEventId id)
```

Cancels a pending event by ID in O(log n). Safe to call during event processing.

### Clear()

```csharp
public void Clear()
```

Removes all pending events while retaining allocated buffers and monotonic ID sequence.

### TryDequeueDue(SimulationTime, out SimulationEvent&lt;TPayload>)

```csharp
public bool TryDequeueDue(SimulationTime now, out SimulationEvent<TPayload> dueEvent)
```

Dequeues the earliest due event at or before `now` in canonical `(DueAt, Id)` order. Recurring events are rescheduled before returning so callers can cancel them immediately while handling the event.

### ProcessDue(SimulationTime, Action&lt;SimulationEvent&lt;TPayload>>, int)

```csharp
public SimulationEventProcessResult ProcessDue(SimulationTime now, Action<SimulationEvent<TPayload>> handler, int maxEvents = 2147483647)
```

Processes up to `maxEvents` due events at or before `now`.

### ProcessDue&lt;TState>(SimulationTime, TState, Action&lt;TState, SimulationEvent&lt;TPayload>>, int)

```csharp
public SimulationEventProcessResult ProcessDue<TState>(SimulationTime now, TState state, Action<TState, SimulationEvent<TPayload>> handler, int maxEvents = 2147483647)
```

Processes up to `maxEvents` due events without closure allocations when used with a static handler.

### CaptureSnapshot()

```csharp
public SimulationEventSchedulerSnapshot<TPayload> CaptureSnapshot()
```

Captures a delegate-free snapshot of pending events sorted in canonical `(DueAt, Id)` order.

### CopyPendingEvents(List&lt;ScheduledSimulationEvent&lt;TPayload>>)

```csharp
public void CopyPendingEvents(List<ScheduledSimulationEvent<TPayload>> destination)
```

Copies pending events in canonical `(DueAt, Id)` order into a caller-owned list without allocating new list storage once sized.

### Restore(in SimulationEventSchedulerSnapshot&lt;TPayload>)

```csharp
public void Restore(in SimulationEventSchedulerSnapshot<TPayload> snapshot)
```

Atomically restores scheduler state from a previously captured snapshot.

### Restore(ulong, ReadOnlySpan&lt;ScheduledSimulationEvent&lt;TPayload>>)

```csharp
public void Restore(ulong nextEventId, ReadOnlySpan<ScheduledSimulationEvent<TPayload>> pendingEvents)
```

Atomically validates and restores scheduler state from delegate-free pending event records, preserving exact deadlines, identifiers, and next-ID monotonicity.

Signatures without a description:

```csharp
public bool Contains(SimulationEventId id)
public bool TryGetPending(SimulationEventId id, out ScheduledSimulationEvent<TPayload> pendingEvent)
public bool TryPeekNextDueTime(out SimulationTime dueAt)
public bool HasDueEvents(SimulationTime now)
```

## Related types

[`SimulationEventBacklogPolicy`](/reference/smoke-core/simulationeventbacklogpolicy/), [`SimulationEventId`](/reference/smoke-core/simulationeventid/), [`SimulationEventProcessResult`](/reference/smoke-core/simulationeventprocessresult/), [`SimulationTime`](/reference/smoke-core/simulationtime/)
