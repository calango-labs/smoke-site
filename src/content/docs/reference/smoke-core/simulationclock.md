---
title: "SimulationClock"
description: "Keeps frame timing active while fixed-step simulation is paused."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationClock.cs)

Keeps frame timing active while fixed-step simulation is paused.

```csharp
public sealed class SimulationClock
```

## Constructors

```csharp
public SimulationClock(double fixedStepSeconds = 0.016666666666666666, int maxCatchUpSteps = 5, double maxFrameDeltaSeconds = 0.25)
```

## Properties

```csharp
public double FixedStepSeconds { get; }
public int MaxCatchUpSteps { get; }
public double MaxFrameDeltaSeconds { get; }
public double AccumulatedSeconds { get; }
public double TotalRenderTimeSeconds { get; }
public double TotalSimulationTimeSeconds { get; }
public ulong SimulationTick { get; }
public bool IsPaused { get; }
```

## Methods

```csharp
public void Reset()
public void RestoreTiming(ulong simulationTick, double totalSimulationTimeSeconds)
public SimulationFrameStep Advance(double rawDeltaSeconds, bool pauseSimulation)
```

## Related types

[`SimulationFrameStep`](/reference/smoke-core/simulationframestep/)
