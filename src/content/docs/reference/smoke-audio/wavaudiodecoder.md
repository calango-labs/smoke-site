---
title: "WavAudioDecoder"
description: "BCL-only Native AOT RIFF/WAVE decoder and PCM-16 encoder."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/WavAudioDecoder.cs)

BCL-only Native AOT RIFF/WAVE decoder and PCM-16 encoder.

```csharp
public static class WavAudioDecoder
```

## Fields

```csharp
public const int MaxDecodedSamples = 67108864
```

## Methods

### LoadFile(string)

```csharp
public static AudioClip LoadFile(string path)
```

Loads and decodes a WAV file incrementally using a bounded work buffer.

### Decode(Stream, string)

```csharp
public static AudioClip Decode(Stream stream, string name = "wav")
```

Decodes a single RIFF/WAVE container starting at the current position of `stream`. Leaves the stream open and positioned immediately after the declared RIFF container on success.

### Decode(ReadOnlySpan&lt;byte>, string)

```csharp
public static AudioClip Decode(ReadOnlySpan<byte> data, string name = "wav")
```

Decodes a single RIFF/WAVE container directly from a memory span without copying the input.

### EncodePcm16(AudioClip)

```csharp
public static byte[] EncodePcm16(AudioClip clip)
```

Encodes an [`AudioClip`](/reference/smoke-audio/audioclip/) as a standard 16-bit PCM WAV byte array.

## Related types

[`AudioClip`](/reference/smoke-audio/audioclip/)
