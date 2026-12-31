---
title: "AudioCueId"
description: "Typed numeric identifier for a data-driven audio cue registered in an AudioCueTable."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioCueTable.cs)

Typed numeric identifier for a data-driven audio cue registered in an [`AudioCueTable`](/reference/smoke-audio/audiocuetable/).

```csharp
public readonly struct AudioCueId : IEquatable<AudioCueId>
```

## Constructors

### AudioCueId(int)

```csharp
public AudioCueId(int Value)
```

Typed numeric identifier for a data-driven audio cue registered in an [`AudioCueTable`](/reference/smoke-audio/audiocuetable/).

## Properties

```csharp
public int Value { get; init; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(AudioCueId left, AudioCueId right)
public static bool operator ==(AudioCueId left, AudioCueId right)
```
