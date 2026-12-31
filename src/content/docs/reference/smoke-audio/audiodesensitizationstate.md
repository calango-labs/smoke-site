---
title: "AudioDesensitizationState"
description: "Transient auditory desensitization state applied to the non-UI mix (muffling, low-frequency ringing, and ambient attenuation)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](/source/src/Smoke.Audio/AudioDesensitizationState.cs)

Transient auditory desensitization state applied to the non-UI mix (muffling, low-frequency ringing, and ambient attenuation).

```csharp
public readonly struct AudioDesensitizationState : IEquatable<AudioDesensitizationState>
```

## Constructors

### AudioDesensitizationState(float, float, float)

```csharp
public AudioDesensitizationState(float Intensity01, float RingingGain01, float AmbientAttenuation01)
```

Transient auditory desensitization state applied to the non-UI mix (muffling, low-frequency ringing, and ambient attenuation).

## Properties

```csharp
public float Intensity01 { get; init; }
public float RingingGain01 { get; init; }
public float AmbientAttenuation01 { get; init; }
public static AudioDesensitizationState None { get; }
```

## Operators

```csharp
public static bool operator !=(AudioDesensitizationState left, AudioDesensitizationState right)
public static bool operator ==(AudioDesensitizationState left, AudioDesensitizationState right)
```
