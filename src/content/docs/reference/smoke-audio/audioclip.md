---
title: "AudioClip"
description: "Immutable normalized float32 PCM audio clip (mono or interleaved stereo)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](/source/src/Smoke.Audio/AudioClip.cs)

Immutable normalized float32 PCM audio clip (mono or interleaved stereo).

```csharp
public sealed class AudioClip
```

## Constructors

```csharp
public AudioClip(string name, int sampleRate, int channels, ReadOnlySpan<float> samples)
```

## Properties

```csharp
public string Name { get; }
public int SampleRate { get; }
public int Channels { get; }
public int FrameCount { get; }
public float DurationSeconds { get; }
public ReadOnlyMemory<float> Samples { get; }
```

## Methods

### CreateFromOwned(string, int, int, float\[\])

```csharp
public static AudioClip CreateFromOwned(string name, int sampleRate, int channels, float[] samples)
```

Creates a clip taking ownership of a pre-allocated sample buffer without copying.
