---
title: "IAudioStreamSource"
description: "Streaming PCM source consumed block-by-block by Audio.AudioMixer without per-block allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioStreaming.cs)

Streaming PCM source consumed block-by-block by `Audio.AudioMixer` without per-block allocations.

```csharp
public interface IAudioStreamSource : IDisposable
```

## Properties

```csharp
int SampleRate { get; }
int Channels { get; }
```

## Methods

### ReadFrames(Span&lt;float>, bool)

```csharp
int ReadFrames(Span<float> interleavedOutput, bool loop)
```

Decodes up to `interleavedOutput.Length / Channels` frames into `interleavedOutput`. Returns the number of frames written; `0` indicates end-of-stream when `loop` is false.

### Reset()

```csharp
void Reset()
```

Resets playback to the beginning of the stream.
