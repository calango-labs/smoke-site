---
title: "ISensoryReceiver"
description: "Value-type or class receiver notified by SensoryBroadcast."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Perception/SensoryContracts.cs)

Value-type or class receiver notified by [`SensoryBroadcast`](/reference/smoke-perception/sensorybroadcast/).

```csharp
public interface ISensoryReceiver
```

## Properties

```csharp
Vector3 WorldPosition { get; }
bool IsActive { get; }
```

## Methods

```csharp
bool AcceptsChannel(SensoryChannel channel)
void OnStimulus(in SensoryStimulusEvent stimulus, float perceivedStrength)
```

## Related types

[`SensoryChannel`](/reference/smoke-perception/sensorychannel/), [`SensoryStimulusEvent`](/reference/smoke-perception/sensorystimulusevent/)
