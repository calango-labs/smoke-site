---
title: "AudioBankReader"
description: "Loads cooked SMAB v1 audio banks and exposes zero-copy stream slices and clip decoding."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](/source/src/Smoke.Audio/AudioBank.cs)

Loads cooked `SMAB` v1 audio banks and exposes zero-copy stream slices and clip decoding.

```csharp
public sealed class AudioBankReader
```

## Properties

```csharp
public int EntryCount { get; }
```

## Methods

### TryCreateStream(string, out ImaAdpcmStreamSource?)

```csharp
public bool TryCreateStream(string cueName, out ImaAdpcmStreamSource? stream)
```

Creates a zero-copy [`ImaAdpcmStreamSource`](/reference/smoke-audio/imaadpcmstreamsource/) over an `ImaAdpcm` entry.

### DecodeClip(string)

```csharp
public AudioClip DecodeClip(string cueName)
```

Decodes either a raw PCM or IMA-ADPCM bank entry into an [`AudioClip`](/reference/smoke-audio/audioclip/).

Signatures without a description:

```csharp
public static AudioBankReader LoadFromFile(string filePath)
public static AudioBankReader Load(ReadOnlyMemory<byte> data)
public bool Contains(string cueName)
```

## Related types

[`AudioClip`](/reference/smoke-audio/audioclip/), [`ImaAdpcmStreamSource`](/reference/smoke-audio/imaadpcmstreamsource/)
