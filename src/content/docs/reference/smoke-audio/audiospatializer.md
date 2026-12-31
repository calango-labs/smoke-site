---
title: "AudioSpatializer"
description: "Pure functions for distance attenuation, constant-power stereo panning, and Doppler pitch shift."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioSpatializer.cs)

Pure functions for distance attenuation, constant-power stereo panning, and Doppler pitch shift.

```csharp
public static class AudioSpatializer
```

## Fields

```csharp
public const float SpeedOfSound = 343
```

## Methods

```csharp
public static float ComputeDistanceAttenuation(float distance, float minDistance, float maxDistance, float rolloff, AudioDistanceModel model)
public static void ComputeStereoPanGains(float pan, out float leftGain, out float rightGain)
public static void ComputeSpatialGains(in AudioListener listener, Vector3 sourcePosition, float minDistance, float maxDistance, float rolloff, AudioDistanceModel model, out float leftGain, out float rightGain)
public static float ComputeDopplerPitch(in AudioListener listener, Vector3 sourcePosition, Vector3 sourceVelocity, float dopplerFactor)
```

## Related types

[`AudioDistanceModel`](/reference/smoke-audio/audiodistancemodel/), [`AudioListener`](/reference/smoke-audio/audiolistener/)
