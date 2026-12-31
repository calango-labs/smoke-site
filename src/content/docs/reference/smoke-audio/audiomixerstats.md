---
title: "AudioMixerStats"
description: "Snapshot of mixer voice usage and output state."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioMixer.cs)

Snapshot of mixer voice usage and output state.

```csharp
public readonly struct AudioMixerStats : IEquatable<AudioMixerStats>
```

## Constructors

### AudioMixerStats(int, int, int, long, long, long, int, string, bool, long)

```csharp
public AudioMixerStats(int ActiveVoices, int MaxVoices, int PeakVoices, long StolenVoices, long DroppedVoices, long RenderedFrames, int SampleRate, string BackendName, bool IsHardwareActive, long Underruns)
```

Snapshot of mixer voice usage and output state.

## Properties

```csharp
public int ActiveVoices { get; init; }
public int MaxVoices { get; init; }
public int PeakVoices { get; init; }
public long StolenVoices { get; init; }
public long DroppedVoices { get; init; }
public long RenderedFrames { get; init; }
public int SampleRate { get; init; }
public string BackendName { get; init; }
public bool IsHardwareActive { get; init; }
public long Underruns { get; init; }
```

## Operators

```csharp
public static bool operator !=(AudioMixerStats left, AudioMixerStats right)
public static bool operator ==(AudioMixerStats left, AudioMixerStats right)
```
