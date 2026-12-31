---
title: "AudioCueDefinition"
description: "Data-driven description of a 2D or 3D audio cue and its playback parameters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioCueTable.cs)

Data-driven description of a 2D or 3D audio cue and its playback parameters.

```csharp
public readonly struct AudioCueDefinition : IEquatable<AudioCueDefinition>
```

## Constructors

### AudioCueDefinition(AudioClip, AudioBus, float, float, float, float, float, byte, bool, Vector3)

```csharp
public AudioCueDefinition(AudioClip Clip, AudioBus Bus = AudioBus.Sfx, float Volume = 1, float Pitch = 1, float MinDistance = 1.5, float MaxDistance = 16, float Rolloff = 1, byte Priority = 160, bool Is2D = false, Vector3 PositionOffset = default)
```

Data-driven description of a 2D or 3D audio cue and its playback parameters.

## Properties

```csharp
public AudioClip Clip { get; init; }
public AudioBus Bus { get; init; }
public float Volume { get; init; }
public float Pitch { get; init; }
public float MinDistance { get; init; }
public float MaxDistance { get; init; }
public float Rolloff { get; init; }
public byte Priority { get; init; }
public bool Is2D { get; init; }
public Vector3 PositionOffset { get; init; }
```

## Methods

```csharp
public AudioPlayOptions ToPlayOptions(Vector3 position, float volumeScale = 1, float distanceScale = 1)
```

## Operators

```csharp
public static bool operator !=(AudioCueDefinition left, AudioCueDefinition right)
public static bool operator ==(AudioCueDefinition left, AudioCueDefinition right)
```

## Related types

[`AudioBus`](/reference/smoke-audio/audiobus/), [`AudioClip`](/reference/smoke-audio/audioclip/), [`AudioPlayOptions`](/reference/smoke-audio/audioplayoptions/)
