---
title: "RigStabilityMonitor"
description: "Explicit temporal accumulator that confirms a rig remains below motion thresholds for a sustained duration before reporting stabilization, preventing single-frame false positives."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/RigQueries.cs)

Explicit temporal accumulator that confirms a rig remains below motion thresholds for a sustained duration before reporting stabilization, preventing single-frame false positives.

```csharp
public struct RigStabilityMonitor
```

## Constructors

```csharp
public RigStabilityMonitor(float maxLinearSpeedMetersPerSec = 0.15, float maxAngularSpeedRadPerSec = 0.35, float requiredStableSeconds = 0.35)
```

## Properties

```csharp
public readonly float MaxLinearSpeedMetersPerSec { get; }
public readonly float MaxAngularSpeedRadPerSec { get; }
public readonly float RequiredStableSeconds { get; }
public float AccumulatedStableSeconds { get; }
public bool IsStabilized { get; }
```

## Methods

### Step(in RigStabilityMetrics, float)

```csharp
public bool Step(in RigStabilityMetrics metrics, float deltaSeconds)
```

Advances the temporal accumulator from the latest [`RigStabilityMetrics`](/reference/smoke-physics/rigstabilitymetrics/).

### Reset()

```csharp
public void Reset()
```

Resets accumulated stabilization time (for example, on a new impact or rig reuse).

## Related types

[`RigStabilityMetrics`](/reference/smoke-physics/rigstabilitymetrics/)
