---
title: "OggVorbisStreamSource"
description: "Pure-C#, BCL-only, Native AOT-safe Ogg Vorbis I streaming decoder (IAudioStreamSource) for high-fidelity compressed music, ambience, and dialogue with zero per-block heap allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/OggVorbisAudio.cs)

Pure-C#, BCL-only, Native AOT-safe Ogg Vorbis I streaming decoder ([`IAudioStreamSource`](/reference/smoke-audio/iaudiostreamsource/)) for high-fidelity compressed music, ambience, and dialogue with zero per-block heap allocations.

```csharp
public sealed class OggVorbisStreamSource : IAudioStreamSource, IDisposable
```

## Constructors

```csharp
public OggVorbisStreamSource(ReadOnlyMemory<byte> oggData)
```

## Properties

```csharp
public int SampleRate { get; }
public int Channels { get; }
```

## Methods

### FromFile(string)

```csharp
public static OggVorbisStreamSource FromFile(string path)
```

Loads an `.ogg` file into memory and opens a zero-allocation streaming decoder over it.

### ReadFrames(Span&lt;float>, bool)

```csharp
public int ReadFrames(Span<float> interleavedOutput, bool loop)
```

Decodes up to `interleavedOutput.Length / Channels` frames into `interleavedOutput`. Returns the number of frames written; `0` indicates end-of-stream when `loop` is false.

### Reset()

```csharp
public void Reset()
```

Resets playback to the beginning of the stream.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`IAudioStreamSource`](/reference/smoke-audio/iaudiostreamsource/)
