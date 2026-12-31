---
title: "ScheduledSimulationEvent<TPayload>"
description: "Delegate-free description of a pending event suitable for inspection and persistence."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationEventScheduler.cs)

Delegate-free description of a pending event suitable for inspection and persistence.

```csharp
public readonly struct ScheduledSimulationEvent<TPayload> : IEquatable<ScheduledSimulationEvent<TPayload>>
```

## Constructors

### ScheduledSimulationEvent(SimulationEventId, SimulationTime, SimulationTime, SimulationEventBacklogPolicy, TPayload)

```csharp
public ScheduledSimulationEvent(SimulationEventId Id, SimulationTime DueAt, SimulationTime Interval, SimulationEventBacklogPolicy BacklogPolicy, TPayload Payload)
```

Delegate-free description of a pending event suitable for inspection and persistence.

## Properties

```csharp
public SimulationEventId Id { get; init; }
public SimulationTime DueAt { get; init; }
public SimulationTime Interval { get; init; }
public SimulationEventBacklogPolicy BacklogPolicy { get; init; }
public TPayload Payload { get; init; }
public bool IsRecurring { get; }
```

## Operators

```csharp
public static bool operator !=(ScheduledSimulationEvent<TPayload> left, ScheduledSimulationEvent<TPayload> right)
public static bool operator ==(ScheduledSimulationEvent<TPayload> left, ScheduledSimulationEvent<TPayload> right)
```

## Related types

[`SimulationEventBacklogPolicy`](/reference/smoke-core/simulationeventbacklogpolicy/), [`SimulationEventId`](/reference/smoke-core/simulationeventid/), [`SimulationTime`](/reference/smoke-core/simulationtime/)
