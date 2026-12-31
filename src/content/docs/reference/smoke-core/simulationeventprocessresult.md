---
title: "SimulationEventProcessResult"
description: "Summary returned by SimulationEventScheduler.ProcessDue."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationEventScheduler.cs)

Summary returned by [`SimulationEventScheduler.ProcessDue`](/reference/smoke-core/simulationeventscheduler-1/).

```csharp
public readonly struct SimulationEventProcessResult : IEquatable<SimulationEventProcessResult>
```

## Constructors

### SimulationEventProcessResult(int, bool, bool)

```csharp
public SimulationEventProcessResult(int ProcessedCount, bool LimitReached, bool HasMoreDue)
```

Summary returned by [`SimulationEventScheduler.ProcessDue`](/reference/smoke-core/simulationeventscheduler-1/).

## Properties

```csharp
public int ProcessedCount { get; init; }
public bool LimitReached { get; init; }
public bool HasMoreDue { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationEventProcessResult left, SimulationEventProcessResult right)
public static bool operator ==(SimulationEventProcessResult left, SimulationEventProcessResult right)
```
