---
title: "AudioPlayOptions"
description: "Playback parameters for starting a 2D or 3D voice."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioPlayOptions.cs)

Playback parameters for starting a 2D or 3D voice.

```csharp
public readonly struct AudioPlayOptions : IEquatable<AudioPlayOptions>
```

## Constructors

```csharp
public AudioPlayOptions()
```

## Properties

### Occlusion

```csharp
public float Occlusion { get; init; }
```

Acoustic occlusion factor in `[0, 1]`; higher values muffle high frequencies via a one-pole low-pass filter.

### ReverbSend

```csharp
public float ReverbSend { get; init; }
```

Reverb send amount in `[0, 1]` routed to the active [`AudioReverbSettings`](/reference/smoke-audio/audioreverbsettings/) zone.

Signatures without a description:

```csharp
public AudioBus Bus { get; init; }
public float Volume { get; init; }
public float Pitch { get; init; }
public float Pan { get; init; }
public bool Loop { get; init; }
public bool Spatial { get; init; }
public Vector3 Position { get; init; }
public Vector3 Velocity { get; init; }
public float MinDistance { get; init; }
public float MaxDistance { get; init; }
public float Rolloff { get; init; }
public AudioDistanceModel DistanceModel { get; init; }
public float DopplerFactor { get; init; }
public byte Priority { get; init; }
```

## Methods

```csharp
public static AudioPlayOptions Create2D(AudioBus bus = AudioBus.Sfx, float volume = 1, float pitch = 1, float pan = 0, bool loop = false, byte priority = 128, float reverbSend = 0)
public static AudioPlayOptions Create3D(Vector3 position, AudioBus bus = AudioBus.Sfx, float volume = 1, float pitch = 1, bool loop = false, float minDistance = 1.5, float maxDistance = 40, float rolloff = 1, AudioDistanceModel distanceModel = AudioDistanceModel.InverseClamped, Vector3 velocity = default, float dopplerFactor = 0, byte priority = 128, float occlusion = 0, float reverbSend = 0.35)
```

## Operators

```csharp
public static bool operator !=(AudioPlayOptions left, AudioPlayOptions right)
public static bool operator ==(AudioPlayOptions left, AudioPlayOptions right)
```

## Related types

[`AudioBus`](/reference/smoke-audio/audiobus/), [`AudioDistanceModel`](/reference/smoke-audio/audiodistancemodel/)
