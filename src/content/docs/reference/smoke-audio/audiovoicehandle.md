---
title: "AudioVoiceHandle"
description: "Generational handle identifying a playing voice inside an IAudioEngine."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioVoiceHandle.cs)

Generational handle identifying a playing voice inside an [`IAudioEngine`](/reference/smoke-audio/iaudioengine/).

```csharp
public readonly struct AudioVoiceHandle : IEquatable<AudioVoiceHandle>
```

## Constructors

### AudioVoiceHandle(uint, uint)

```csharp
public AudioVoiceHandle(uint Index, uint Generation)
```

Generational handle identifying a playing voice inside an [`IAudioEngine`](/reference/smoke-audio/iaudioengine/).

## Properties

```csharp
public uint Index { get; init; }
public uint Generation { get; init; }
public static AudioVoiceHandle Invalid { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(AudioVoiceHandle left, AudioVoiceHandle right)
public static bool operator ==(AudioVoiceHandle left, AudioVoiceHandle right)
```
