---
title: "SimulationCadenceDispatch"
description: "One admitted simulation update produced by SimulationCadenceScheduler.Step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SimulationCadenceLod.cs)

One admitted simulation update produced by [`SimulationCadenceScheduler.Step`](/reference/smoke-world/simulationcadencescheduler/).

```csharp
public readonly struct SimulationCadenceDispatch : IEquatable<SimulationCadenceDispatch>
```

## Constructors

### SimulationCadenceDispatch(SimulationLodHandle, ulong, SimulationCadenceTier, int, float, SimulationTime, SimulationTime, ulong, int, bool, bool)

```csharp
public SimulationCadenceDispatch(SimulationLodHandle Handle, ulong UserData, SimulationCadenceTier Tier, int Interval, float Relevance, SimulationTime DispatchedAt, SimulationTime ElapsedSinceLastExecution, ulong StepNumber, int DeferredSteps, bool IsFirstExecution, bool IsResumedFromSuspension)
```

One admitted simulation update produced by [`SimulationCadenceScheduler.Step`](/reference/smoke-world/simulationcadencescheduler/).

## Properties

```csharp
public SimulationLodHandle Handle { get; init; }
public ulong UserData { get; init; }
public SimulationCadenceTier Tier { get; init; }
public int Interval { get; init; }
public float Relevance { get; init; }
public SimulationTime DispatchedAt { get; init; }
public SimulationTime ElapsedSinceLastExecution { get; init; }
public ulong StepNumber { get; init; }
public int DeferredSteps { get; init; }
public bool IsFirstExecution { get; init; }
public bool IsResumedFromSuspension { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationCadenceDispatch left, SimulationCadenceDispatch right)
public static bool operator ==(SimulationCadenceDispatch left, SimulationCadenceDispatch right)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`SimulationCadenceTier`](/reference/smoke-world/simulationcadencetier/), [`SimulationLodHandle`](/reference/smoke-world/simulationlodhandle/)
