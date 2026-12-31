---
title: "PropagatedStimulus"
description: "Opaque sensory stimulus emitted into a StimulusPropagator."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/StimulusPropagator.cs)

Opaque sensory stimulus emitted into a [`StimulusPropagator`](/reference/smoke-perception/stimuluspropagator/).

```csharp
public readonly struct PropagatedStimulus : IEquatable<PropagatedStimulus>
```

## Constructors

### PropagatedStimulus(ulong, ulong, int, Vector3, float, float, SimulationTime, int)

```csharp
public PropagatedStimulus(ulong EventId, ulong SourceId, int Category, Vector3 Origin, float BaseIntensity, float MaxRadiusMeters, SimulationTime EmittedAt, int PayloadTag = 0)
```

Opaque sensory stimulus emitted into a [`StimulusPropagator`](/reference/smoke-perception/stimuluspropagator/).

## Properties

```csharp
public ulong EventId { get; init; }
public ulong SourceId { get; init; }
public int Category { get; init; }
public Vector3 Origin { get; init; }
public float BaseIntensity { get; init; }
public float MaxRadiusMeters { get; init; }
public SimulationTime EmittedAt { get; init; }
public int PayloadTag { get; init; }
```

## Operators

```csharp
public static bool operator !=(PropagatedStimulus left, PropagatedStimulus right)
public static bool operator ==(PropagatedStimulus left, PropagatedStimulus right)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/)
