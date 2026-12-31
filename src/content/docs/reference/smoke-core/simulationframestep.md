---
title: "SimulationFrameStep"
description: "Frame timing slice distinguishing always-running render delta from pausable simulation delta."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationClock.cs)

Frame timing slice distinguishing always-running render delta from pausable simulation delta.

```csharp
public readonly struct SimulationFrameStep
```

## Constructors

```csharp
public SimulationFrameStep(double renderDeltaSeconds, double simulationDeltaSeconds, int fixedStepCount, double fixedStepSeconds, double interpolationAlpha, ulong simulationTick, bool isSimulationPaused)
```

## Properties

```csharp
public double RenderDeltaSeconds { get; }
public double SimulationDeltaSeconds { get; }
public int FixedStepCount { get; }
public double FixedStepSeconds { get; }
public double InterpolationAlpha { get; }
public ulong SimulationTick { get; }
public bool IsSimulationPaused { get; }
```
