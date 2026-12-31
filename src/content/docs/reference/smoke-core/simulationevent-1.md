---
title: "SimulationEvent<TPayload>"
description: "Due event dispatched by SimulationEventScheduler<TPayload>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](/source/src/Smoke.Core/SimulationEventScheduler.cs)

Due event dispatched by [`SimulationEventScheduler<TPayload>`](/reference/smoke-core/simulationeventscheduler-1/).

```csharp
public readonly struct SimulationEvent<TPayload> : IEquatable<SimulationEvent<TPayload>>
```

## Constructors

### SimulationEvent(SimulationEventId, SimulationTime, SimulationTime, SimulationTime, long, long, TPayload)

```csharp
public SimulationEvent(SimulationEventId Id, SimulationTime ScheduledAt, SimulationTime DispatchedAt, SimulationTime Interval, long OccurrenceCount, long SkippedCount, TPayload Payload)
```

Due event dispatched by [`SimulationEventScheduler<TPayload>`](/reference/smoke-core/simulationeventscheduler-1/).

## Properties

```csharp
public SimulationEventId Id { get; init; }
public SimulationTime ScheduledAt { get; init; }
public SimulationTime DispatchedAt { get; init; }
public SimulationTime Interval { get; init; }
public long OccurrenceCount { get; init; }
public long SkippedCount { get; init; }
public TPayload Payload { get; init; }
public bool IsRecurring { get; }
public SimulationTime Delay { get; }
```

## Operators

```csharp
public static bool operator !=(SimulationEvent<TPayload> left, SimulationEvent<TPayload> right)
public static bool operator ==(SimulationEvent<TPayload> left, SimulationEvent<TPayload> right)
```

## Related types

[`SimulationEventId`](/reference/smoke-core/simulationeventid/), [`SimulationTime`](/reference/smoke-core/simulationtime/)
