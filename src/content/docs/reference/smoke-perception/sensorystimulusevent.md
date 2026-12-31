---
title: "SensoryStimulusEvent"
description: "Immutable world-space sensory stimulus broadcast to nearby receivers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/SensoryContracts.cs)

Immutable world-space sensory stimulus broadcast to nearby receivers.

```csharp
public readonly struct SensoryStimulusEvent : IEquatable<SensoryStimulusEvent>
```

## Constructors

### SensoryStimulusEvent(SensoryChannel, Vector3, float, float, int)

```csharp
public SensoryStimulusEvent(SensoryChannel Channel, Vector3 Origin, float Intensity, float RadiusMeters, int SourceId = 0)
```

Immutable world-space sensory stimulus broadcast to nearby receivers.

## Properties

```csharp
public SensoryChannel Channel { get; init; }
public Vector3 Origin { get; init; }
public float Intensity { get; init; }
public float RadiusMeters { get; init; }
public int SourceId { get; init; }
```

## Operators

```csharp
public static bool operator !=(SensoryStimulusEvent left, SensoryStimulusEvent right)
public static bool operator ==(SensoryStimulusEvent left, SensoryStimulusEvent right)
```

## Related types

[`SensoryChannel`](/reference/smoke-perception/sensorychannel/)
