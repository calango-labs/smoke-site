---
title: "AudioBankWriter"
description: "Packs named AudioClip or SMKA IMA-ADPCM cues into a SMAB v1 binary bank."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioBank.cs)

Packs named [`AudioClip`](/reference/smoke-audio/audioclip/) or `SMKA` IMA-ADPCM cues into a `SMAB` v1 binary bank.

```csharp
public sealed class AudioBankWriter
```

## Constructors

```csharp
public AudioBankWriter()
```

## Fields

```csharp
public const int HeaderSize = 20
```

## Properties

```csharp
public int EntryCount { get; }
```

## Methods

### AddClip(string, AudioClip, bool)

```csharp
public void AddClip(string cueName, AudioClip clip, bool compressToImaAdpcm = true)
```

Adds an [`AudioClip`](/reference/smoke-audio/audioclip/) to the bank, optionally compressing to `SMKA` IMA-ADPCM.

### AddRawEntry(string, AudioBankEntryFormat, int, int, ReadOnlySpan&lt;byte>)

```csharp
public void AddRawEntry(string cueName, AudioBankEntryFormat format, int sampleRate, int channels, ReadOnlySpan<byte> payload)
```

Adds a pre-encoded payload to the bank.

Signatures without a description:

```csharp
public void WriteToFile(string filePath)
public void WriteToStream(Stream output)
```

## Related types

[`AudioBankEntryFormat`](/reference/smoke-audio/audiobankentryformat/), [`AudioClip`](/reference/smoke-audio/audioclip/)
