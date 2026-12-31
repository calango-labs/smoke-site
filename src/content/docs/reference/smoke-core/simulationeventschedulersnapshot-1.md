---
title: "SimulationEventSchedulerSnapshot<TPayload>"
description: "Delegate-free snapshot of a SimulationEventScheduler<TPayload> in canonical (DueAt, Id) order."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationEventScheduler.cs)

Delegate-free snapshot of a [`SimulationEventScheduler<TPayload>`](/reference/smoke-core/simulationeventscheduler-1/) in canonical `(DueAt, Id)` order.

```csharp
public readonly struct SimulationEventSchedulerSnapshot<TPayload>
```

## Constructors

```csharp
public SimulationEventSchedulerSnapshot(ulong nextEventId, ScheduledSimulationEvent<TPayload>[] pendingEvents)
```

## Properties

```csharp
public ulong NextEventId { get; }
public ReadOnlySpan<ScheduledSimulationEvent<TPayload>> PendingEvents { get; }
public int PendingCount { get; }
```
