---
title: "SimulationCadencePolicy"
description: "Relevance thresholds, symmetric hysteresis deadband, and fixed-step intervals for SimulationCadenceScheduler."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SimulationCadenceLod.cs)

Relevance thresholds, symmetric hysteresis deadband, and fixed-step intervals for [`SimulationCadenceScheduler`](/reference/smoke-world/simulationcadencescheduler/). Higher relevance maps to higher update frequency; relevance below [`SimulationCadencePolicy.CoarseThreshold`](/reference/smoke-world/simulationcadencepolicy/) (with hysteresis) suspends the entity.

```csharp
public readonly struct SimulationCadencePolicy : IEquatable<SimulationCadencePolicy>
```

## Constructors

```csharp
public SimulationCadencePolicy(float fullThreshold, float reducedThreshold, float coarseThreshold, float hysteresis = 0.05, int fullInterval = 1, int reducedInterval = 2, int coarseInterval = 4)
```

## Properties

```csharp
public static SimulationCadencePolicy Default { get; }
public float FullThreshold { get; }
public float ReducedThreshold { get; }
public float CoarseThreshold { get; }
public float Hysteresis { get; }
public int FullInterval { get; }
public int ReducedInterval { get; }
public int CoarseInterval { get; }
```

## Methods

### GetInterval(SimulationCadenceTier)

```csharp
public int GetInterval(SimulationCadenceTier tier)
```

Returns the fixed-step interval for `tier`, or `0` when [`SimulationCadenceTier.Suspended`](/reference/smoke-world/simulationcadencetier/).

### ClassifyInitial(float)

```csharp
public SimulationCadenceTier ClassifyInitial(float relevance)
```

Classifies an initial relevance value without hysteresis bias.

### EvaluateTransition(SimulationCadenceTier, float)

```csharp
public SimulationCadenceTier EvaluateTransition(SimulationCadenceTier previous, float relevance)
```

Evaluates the next tier from `previous` using symmetric hysteresis: promotions require `relevance >= threshold + Hysteresis`; demotions require `relevance < threshold - Hysteresis`.

## Operators

```csharp
public static bool operator !=(SimulationCadencePolicy left, SimulationCadencePolicy right)
public static bool operator ==(SimulationCadencePolicy left, SimulationCadencePolicy right)
```

## Related types

[`SimulationCadenceTier`](/reference/smoke-world/simulationcadencetier/)
