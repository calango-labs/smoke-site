---
title: "OggVorbisDecoder"
description: "Pure-C#, BCL-only, Native AOT-safe Ogg Vorbis I decoder producing immutable AudioClip instances."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/OggVorbisAudio.cs)

Pure-C#, BCL-only, Native AOT-safe Ogg Vorbis I decoder producing immutable [`AudioClip`](/reference/smoke-audio/audioclip/) instances. Optional and trim-friendly: games that only use WAV or IMA-ADPCM do not pay for Vorbis code in Native AOT builds.

```csharp
public static class OggVorbisDecoder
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

Loads and decodes an Ogg Vorbis (`.ogg`) file into an [`AudioClip`](/reference/smoke-audio/audioclip/).

### Decode(Stream, string)

```csharp
public static AudioClip Decode(Stream stream, string name = "ogg")
```

Decodes an Ogg Vorbis stream into an [`AudioClip`](/reference/smoke-audio/audioclip/).

### Decode(ReadOnlyMemory&lt;byte>, string)

```csharp
public static AudioClip Decode(ReadOnlyMemory<byte> data, string name = "ogg")
```

Decodes an in-memory Ogg Vorbis payload into an [`AudioClip`](/reference/smoke-audio/audioclip/).

## Related types

[`AudioClip`](/reference/smoke-audio/audioclip/)
