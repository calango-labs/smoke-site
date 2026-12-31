---
title: "ImaAdpcmStreamSource"
description: "Zero-allocation streaming decoder for SMKA IMA-ADPCM payloads produced by ImaAdpcmCodec."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioStreaming.cs)

Zero-allocation streaming decoder for `SMKA` IMA-ADPCM payloads produced by [`ImaAdpcmCodec`](/reference/smoke-audio/imaadpcmcodec/).

```csharp
public sealed class ImaAdpcmStreamSource : IAudioStreamSource, IDisposable
```

## Constructors

```csharp
public ImaAdpcmStreamSource(ReadOnlyMemory<byte> encodedData)
```

## Properties

```csharp
public int SampleRate { get; }
public int Channels { get; }
public int TotalFrames { get; }
```

## Methods

### Reset()

```csharp
public void Reset()
```

Resets playback to the beginning of the stream.

### ReadFrames(Span&lt;float>, bool)

```csharp
public int ReadFrames(Span<float> interleavedOutput, bool loop)
```

Decodes up to `interleavedOutput.Length / Channels` frames into `interleavedOutput`. Returns the number of frames written; `0` indicates end-of-stream when `loop` is false.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`IAudioStreamSource`](/reference/smoke-audio/iaudiostreamsource/)
