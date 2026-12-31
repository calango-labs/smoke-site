---
title: "AudioCueTable"
description: "Allocation-free O(1) lookup table mapping integer cue IDs to AudioCueDefinition records."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioCueTable.cs)

Allocation-free O(1) lookup table mapping integer cue IDs to [`AudioCueDefinition`](/reference/smoke-audio/audiocuedefinition/) records. Allows independent gameplay/presentation modules to register cues without editing a central switch statement.

```csharp
public sealed class AudioCueTable
```

## Constructors

### AudioCueTable(int)

```csharp
public AudioCueTable(int initialCapacity = 32)
```

Allocation-free O(1) lookup table mapping integer cue IDs to [`AudioCueDefinition`](/reference/smoke-audio/audiocuedefinition/) records. Allows independent gameplay/presentation modules to register cues without editing a central switch statement.

## Methods

```csharp
public void Register(int cueId, in AudioCueDefinition definition)
public void Register(AudioCueId cueId, in AudioCueDefinition definition)
public bool TryGet(int cueId, out AudioCueDefinition definition)
public bool TryGet(AudioCueId cueId, out AudioCueDefinition definition)
public void CopyTo(AudioCueTable target)
```

## Related types

[`AudioCueDefinition`](/reference/smoke-audio/audiocuedefinition/), [`AudioCueId`](/reference/smoke-audio/audiocueid/)
