---
title: "StimulusPropagationQuery"
description: "Context passed to a consumer's attenuation/obstruction evaluator after spatial broadphase filtering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Perception/StimulusPropagator.cs)

Context passed to a consumer's attenuation/obstruction evaluator after spatial broadphase filtering.

```csharp
public readonly struct StimulusPropagationQuery : IEquatable<StimulusPropagationQuery>
```

## Constructors

### StimulusPropagationQuery(PropagatedStimulus, StimulusObserverEndpoint, float)

```csharp
public StimulusPropagationQuery(PropagatedStimulus Stimulus, StimulusObserverEndpoint Observer, float DistanceMeters)
```

Context passed to a consumer's attenuation/obstruction evaluator after spatial broadphase filtering.

## Properties

```csharp
public PropagatedStimulus Stimulus { get; init; }
public StimulusObserverEndpoint Observer { get; init; }
public float DistanceMeters { get; init; }
```

## Operators

```csharp
public static bool operator !=(StimulusPropagationQuery left, StimulusPropagationQuery right)
public static bool operator ==(StimulusPropagationQuery left, StimulusPropagationQuery right)
```

## Related types

[`PropagatedStimulus`](/reference/smoke-perception/propagatedstimulus/), [`StimulusObserverEndpoint`](/reference/smoke-perception/stimulusobserverendpoint/)
