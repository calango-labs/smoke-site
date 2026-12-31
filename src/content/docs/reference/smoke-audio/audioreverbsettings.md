---
title: "AudioReverbSettings"
description: "Acoustic reverb zone parameters applied to the reverb send bus in Audio.AudioMixer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioReverbProcessor.cs)

Acoustic reverb zone parameters applied to the reverb send bus in `Audio.AudioMixer`.

```csharp
public readonly struct AudioReverbSettings : IEquatable<AudioReverbSettings>
```

## Constructors

### AudioReverbSettings(float, float, float)

```csharp
public AudioReverbSettings(float WetMix, float RoomSize, float Damping)
```

Acoustic reverb zone parameters applied to the reverb send bus in `Audio.AudioMixer`.

## Properties

```csharp
public float WetMix { get; init; }
public float RoomSize { get; init; }
public float Damping { get; init; }
public static AudioReverbSettings None { get; }
public static AudioReverbSettings OutdoorOpen { get; }
public static AudioReverbSettings ForestCanopy { get; }
public static AudioReverbSettings InteriorRoom { get; }
public static AudioReverbSettings ConcreteHall { get; }
```

## Operators

```csharp
public static bool operator !=(AudioReverbSettings left, AudioReverbSettings right)
public static bool operator ==(AudioReverbSettings left, AudioReverbSettings right)
```
