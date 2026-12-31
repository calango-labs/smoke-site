---
title: "ImaAdpcmCodec"
description: "Pure-C#, BCL-only, Native AOT-safe 4-bit IMA-ADPCM codec (~4:1 compression vs 16-bit PCM) for compact ambient loops, music, and dialogue streaming."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioStreaming.cs)

Pure-C#, BCL-only, Native AOT-safe 4-bit IMA-ADPCM codec (~4:1 compression vs 16-bit PCM) for compact ambient loops, music, and dialogue streaming.

```csharp
public static class ImaAdpcmCodec
```

## Fields

### Magic

```csharp
public const uint Magic = 1095454035
```

Magic header for Smoke compressed streaming audio (`SMKA`).

Signatures without a description:

```csharp
public const int HeaderSizeBytes = 16
```

## Methods

### EncodeMono(ReadOnlySpan&lt;float>, int)

```csharp
public static byte[] EncodeMono(ReadOnlySpan<float> samples, int sampleRate)
```

Encodes mono float32 PCM samples in `[-1, 1]` into a compact `SMKA` IMA-ADPCM byte payload.

### EncodeStereo(ReadOnlySpan&lt;float>, int)

```csharp
public static byte[] EncodeStereo(ReadOnlySpan<float> interleavedSamples, int sampleRate)
```

Encodes interleaved stereo float32 PCM samples in `[-1, 1]` into a compact `SMKA` IMA-ADPCM payload.
