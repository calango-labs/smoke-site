---
title: "SimulationAdvanceResult"
description: "Summary of time, logical frames, and fixed simulation steps processed by an advance call."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationAdvanceResult.cs)

Summary of time, logical frames, and fixed simulation steps processed by an advance call.

```csharp
public readonly struct SimulationAdvanceResult : IEquatable<SimulationAdvanceResult>
```

## Constructors

### SimulationAdvanceResult(int, int, ulong, ulong, double, double, double, double, bool)

```csharp
public SimulationAdvanceResult(int FramesExecuted, int FixedStepsExecuted, ulong FrameIndex, ulong SimulationStep, double RequestedSeconds, double SimulatedSeconds, double DiscardedSeconds, double AccumulatedSeconds, bool IsSimulationPaused)
```

Summary of time, logical frames, and fixed simulation steps processed by an advance call.

## Properties

```csharp
public int FramesExecuted { get; init; }
public int FixedStepsExecuted { get; init; }
public ulong FrameIndex { get; init; }
public ulong SimulationStep { get; init; }
public double RequestedSeconds { get; init; }
public double SimulatedSeconds { get; init; }
public double DiscardedSeconds { get; init; }
public double AccumulatedSeconds { get; init; }
public bool IsSimulationPaused { get; init; }
public bool WasSaturated { get; }
```

## Operators

```csharp
public static bool operator !=(SimulationAdvanceResult left, SimulationAdvanceResult right)
public static bool operator ==(SimulationAdvanceResult left, SimulationAdvanceResult right)
```
