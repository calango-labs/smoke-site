---
title: "SimulationCadenceStepResult"
description: "Summary metrics for a single fixed-step evaluation of SimulationCadenceScheduler."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SimulationCadenceLod.cs)

Summary metrics for a single fixed-step evaluation of [`SimulationCadenceScheduler`](/reference/smoke-world/simulationcadencescheduler/).

```csharp
public readonly struct SimulationCadenceStepResult : IEquatable<SimulationCadenceStepResult>
```

## Constructors

### SimulationCadenceStepResult(ulong, SimulationTime, int, int, int, int, int, int, bool)

```csharp
public SimulationCadenceStepResult(ulong StepNumber, SimulationTime CurrentTime, int Budget, int ActiveCount, int EligibleCount, int ExecutedCount, int DeferredCount, int SuspendedCount, bool WasPaused)
```

Summary metrics for a single fixed-step evaluation of [`SimulationCadenceScheduler`](/reference/smoke-world/simulationcadencescheduler/).

## Properties

```csharp
public ulong StepNumber { get; init; }
public SimulationTime CurrentTime { get; init; }
public int Budget { get; init; }
public int ActiveCount { get; init; }
public int EligibleCount { get; init; }
public int ExecutedCount { get; init; }
public int DeferredCount { get; init; }
public int SuspendedCount { get; init; }
public bool WasPaused { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationCadenceStepResult left, SimulationCadenceStepResult right)
public static bool operator ==(SimulationCadenceStepResult left, SimulationCadenceStepResult right)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/)
