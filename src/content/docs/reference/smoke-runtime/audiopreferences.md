---
title: "AudioPreferences"
description: "Audio bus percentages and mute state requested by the player."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/AudioPreferences.cs)

Audio bus percentages and mute state requested by the player.

```csharp
public readonly struct AudioPreferences : IEquatable<AudioPreferences>
```

## Constructors

### AudioPreferences(int, int, int, bool)

```csharp
public AudioPreferences(int MasterVolumePercent, int SfxVolumePercent, int AmbientVolumePercent, bool Muted)
```

Audio bus percentages and mute state requested by the player.

## Properties

```csharp
public int MasterVolumePercent { get; init; }
public int SfxVolumePercent { get; init; }
public int AmbientVolumePercent { get; init; }
public bool Muted { get; init; }
public static AudioPreferences Default { get; }
```

## Methods

```csharp
public static AudioPreferences Capture(IAudioEngine audio)
public void Apply(IAudioEngine audio)
```

## Operators

```csharp
public static bool operator !=(AudioPreferences left, AudioPreferences right)
public static bool operator ==(AudioPreferences left, AudioPreferences right)
```

## Related types

[`IAudioEngine`](/reference/smoke-audio/iaudioengine/)
