---
title: "SimulationTimelineSnapshot"
description: "Serializable point-in-time state of a SimulationTimeline."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationTimeline.cs)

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
