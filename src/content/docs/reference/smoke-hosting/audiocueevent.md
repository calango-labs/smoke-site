---
title: "AudioCueEvent"
description: "Standard zero-allocation 3D audio cue published over GameEventBus."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/FeedbackEvents.cs)

Standard zero-allocation 3D audio cue published over [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

```csharp
public readonly struct AudioCueEvent : IEquatable<AudioCueEvent>
```

## Constructors

### AudioCueEvent(int, Vector3, int)

```csharp
public AudioCueEvent(int CueId, Vector3 Position, int Variant = 0)
```

Standard zero-allocation 3D audio cue published over [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

## Properties

```csharp
public int CueId { get; init; }
public Vector3 Position { get; init; }
public int Variant { get; init; }
```

## Operators

```csharp
public static bool operator !=(AudioCueEvent left, AudioCueEvent right)
public static bool operator ==(AudioCueEvent left, AudioCueEvent right)
```
