---
title: "SimulationCadenceEntityState"
description: "Read-only snapshot of a registered entity's cadence, deferral, and execution state."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SimulationCadenceLod.cs)

Read-only snapshot of a registered entity's cadence, deferral, and execution state.

```csharp
public readonly struct SimulationCadenceEntityState : IEquatable<SimulationCadenceEntityState>
```

## Constructors

### SimulationCadenceEntityState(SimulationLodHandle, ulong, float, SimulationCadenceTier, int, SimulationTime, ulong, bool, bool, int, long, long)

```csharp
public SimulationCadenceEntityState(SimulationLodHandle Handle, ulong UserData, float Relevance, SimulationCadenceTier Tier, int Interval, SimulationTime LastExecutedAt, ulong LastExecutedStep, bool HasExecuted, bool IsPendingResume, int DeferredSteps, long TotalExecutions, long TotalDeferrals)
```

Read-only snapshot of a registered entity's cadence, deferral, and execution state.

## Properties

```csharp
public SimulationLodHandle Handle { get; init; }
public ulong UserData { get; init; }
public float Relevance { get; init; }
public SimulationCadenceTier Tier { get; init; }
public int Interval { get; init; }
public SimulationTime LastExecutedAt { get; init; }
public ulong LastExecutedStep { get; init; }
public bool HasExecuted { get; init; }
public bool IsPendingResume { get; init; }
public int DeferredSteps { get; init; }
public long TotalExecutions { get; init; }
public long TotalDeferrals { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationCadenceEntityState left, SimulationCadenceEntityState right)
public static bool operator ==(SimulationCadenceEntityState left, SimulationCadenceEntityState right)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`SimulationCadenceTier`](/reference/smoke-world/simulationcadencetier/), [`SimulationLodHandle`](/reference/smoke-world/simulationlodhandle/)
