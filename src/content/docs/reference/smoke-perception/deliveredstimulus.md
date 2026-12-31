---
title: "DeliveredStimulus"
description: "Delivered stimulus after spatial filtering, attenuation, obstruction, and deduplication."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Perception/StimulusPropagator.cs)

Delivered stimulus after spatial filtering, attenuation, obstruction, and deduplication.

```csharp
public readonly struct DeliveredStimulus : IEquatable<DeliveredStimulus>
```

## Constructors

### DeliveredStimulus(int, PropagatedStimulus, float, SimulationTime)

```csharp
public DeliveredStimulus(int ObserverIndex, PropagatedStimulus Stimulus, float PerceivedStrength, SimulationTime DeliveredAt)
```

Delivered stimulus after spatial filtering, attenuation, obstruction, and deduplication.

## Properties

```csharp
public int ObserverIndex { get; init; }
public PropagatedStimulus Stimulus { get; init; }
public float PerceivedStrength { get; init; }
public SimulationTime DeliveredAt { get; init; }
```

## Operators

```csharp
public static bool operator !=(DeliveredStimulus left, DeliveredStimulus right)
public static bool operator ==(DeliveredStimulus left, DeliveredStimulus right)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`PropagatedStimulus`](/reference/smoke-perception/propagatedstimulus/)
