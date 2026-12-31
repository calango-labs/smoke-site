---
title: "SensoryBroadcast"
description: "Zero-allocation spatial broadcast helper for vision, hearing, and olfaction stimuli."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/SensoryContracts.cs)

Zero-allocation spatial broadcast helper for vision, hearing, and olfaction stimuli.

```csharp
public static class SensoryBroadcast
```

## Methods

### DispatchEvaluated&lt;TReceiver, TStimulus>(Span&lt;TReceiver>, in TStimulus, EvaluateReceiver&lt;TReceiver, TStimulus>)

```csharp
public static int DispatchEvaluated<TReceiver, TStimulus>(Span<TReceiver> receivers, in TStimulus stimulus, SensoryBroadcast.EvaluateReceiver<TReceiver, TStimulus> evaluate)
```

Dispatches a caller's sensory evaluation over a mutable receiver batch.

### Dispatch&lt;TReceiver>(in SensoryStimulusEvent, Span&lt;TReceiver>)

```csharp
public static int Dispatch<TReceiver>(in SensoryStimulusEvent stimulus, Span<TReceiver> receivers) where TReceiver : ISensoryReceiver
```

Delivers `stimulus` to all active receivers within [`SensoryStimulusEvent.RadiusMeters`](/reference/smoke-perception/sensorystimulusevent/) with linear distance attenuation. Returns the number of notified receivers.

## Related types

[`SensoryStimulusEvent`](/reference/smoke-perception/sensorystimulusevent/)
