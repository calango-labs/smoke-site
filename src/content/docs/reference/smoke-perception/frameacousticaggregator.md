---
title: "FrameAcousticAggregator"
description: "Fixed-capacity, zero-allocation per-frame acoustic event aggregator that coalesces overlapping stimuli within the same spatial cell (keeping the strongest stimulus) before broadcasting over AI receivers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/FrameAcousticAggregator.cs)

Fixed-capacity, zero-allocation per-frame acoustic event aggregator that coalesces overlapping stimuli within the same spatial cell (keeping the strongest stimulus) before broadcasting over AI receivers.

```csharp
public sealed class FrameAcousticAggregator
```

## Constructors

### FrameAcousticAggregator(float, int)

```csharp
public FrameAcousticAggregator(float cellSizeMeters = 6, int capacity = 32)
```

Fixed-capacity, zero-allocation per-frame acoustic event aggregator that coalesces overlapping stimuli within the same spatial cell (keeping the strongest stimulus) before broadcasting over AI receivers.

## Properties

```csharp
public int PendingCount { get; }
```

## Methods

```csharp
public void Enqueue(in SensoryStimulusEvent stimulus)
public int Flush<TReceiver>(Span<TReceiver> receivers) where TReceiver : ISensoryReceiver
public void Clear()
```

## Related types

[`SensoryStimulusEvent`](/reference/smoke-perception/sensorystimulusevent/)
