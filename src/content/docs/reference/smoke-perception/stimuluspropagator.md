---
title: "StimulusPropagator"
description: "Opt-in, allocation-free (once warmed) stimulus propagator that reuses SpatialCellGrid to filter observers spatially before running consumer-supplied attenuation/obstruction queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/StimulusPropagator.cs)

Opt-in, allocation-free (once warmed) stimulus propagator that reuses [`SpatialCellGrid`](/reference/smoke-perception/spatialcellgrid/) to filter observers spatially before running consumer-supplied attenuation/obstruction queries. Deduplicates multiple deliveries of the same `(ObserverIndex, EventId)` at the same simulation time. Call ResetDeduplication to start another batch at that time. Requires no audio, physics, or rendering subsystem.

```csharp
public sealed class StimulusPropagator
```

## Constructors

```csharp
public StimulusPropagator(int maxObservers, float cellSizeMeters = 16, int bucketCount = 256)
```

## Properties

### LastBroadphaseCandidates

```csharp
public int LastBroadphaseCandidates { get; }
```

Number of broadphase spatial candidates examined in the most recent [`StimulusPropagator.Propagate`](/reference/smoke-perception/stimuluspropagator/) call.

### LastExpensiveQueries

```csharp
public int LastExpensiveQueries { get; }
```

Number of expensive attenuation/obstruction evaluations invoked in the most recent [`StimulusPropagator.Propagate`](/reference/smoke-perception/stimuluspropagator/) call.

### LastDeliveredCount

```csharp
public int LastDeliveredCount { get; }
```

Number of stimuli delivered in the most recent [`StimulusPropagator.Propagate`](/reference/smoke-perception/stimuluspropagator/) call.

Signatures without a description:

```csharp
public int Capacity { get; }
public int ObserverCount { get; }
```

## Methods

### RebuildObservers(ReadOnlySpan&lt;StimulusObserverEndpoint>)

```csharp
public void RebuildObservers(ReadOnlySpan<StimulusObserverEndpoint> observers)
```

Rebuilds the spatial grid from the current frame's active observers without allocating.

### ResetDeduplication()

```csharp
public void ResetDeduplication()
```

Resets per-observer deduplication state (call at the start of a new propagation batch or when reusing event IDs).

### Propagate(in PropagatedStimulus, SimulationTime, Func&lt;StimulusPropagationQuery, float>, Span&lt;DeliveredStimulus>, float)

```csharp
public int Propagate(in PropagatedStimulus stimulus, SimulationTime currentTime, Func<StimulusPropagationQuery, float> evaluateTransmission, Span<DeliveredStimulus> deliveries, float minimumStrength = 0.0001)
```

Propagates `stimulus` to spatially eligible observers using consumer-supplied `evaluateTransmission` (returning multiplier in `[0, 1]`, where `0` blocks delivery). Writes delivered events into `deliveries` and returns the count written.

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`DeliveredStimulus`](/reference/smoke-perception/deliveredstimulus/), [`PropagatedStimulus`](/reference/smoke-perception/propagatedstimulus/), [`StimulusObserverEndpoint`](/reference/smoke-perception/stimulusobserverendpoint/), [`StimulusPropagationQuery`](/reference/smoke-perception/stimuluspropagationquery/)
