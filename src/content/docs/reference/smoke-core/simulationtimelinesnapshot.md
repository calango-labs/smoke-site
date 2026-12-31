---
title: "SimulationTimelineSnapshot"
description: "Serializable point-in-time state of a SimulationTimeline."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](/source/src/Smoke.Core/SimulationTimeline.cs)

Serializable point-in-time state of a [`SimulationTimeline`](/reference/smoke-core/simulationtimeline/).

```csharp
public readonly struct SimulationTimelineSnapshot : IEquatable<SimulationTimelineSnapshot>
```

## Constructors

### SimulationTimelineSnapshot(SimulationTime, bool, double)

```csharp
public SimulationTimelineSnapshot(SimulationTime CurrentTime, bool IsPaused, double FractionalMicroseconds = 0)
```

Serializable point-in-time state of a [`SimulationTimeline`](/reference/smoke-core/simulationtimeline/).

## Properties

```csharp
public SimulationTime CurrentTime { get; init; }
public bool IsPaused { get; init; }
public double FractionalMicroseconds { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationTimelineSnapshot left, SimulationTimelineSnapshot right)
public static bool operator ==(SimulationTimelineSnapshot left, SimulationTimelineSnapshot right)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/)
