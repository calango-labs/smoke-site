---
title: "CinematicAudioCue"
description: "Audio command cue owned by the cinematic sequence."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

Audio command cue owned by the cinematic sequence.

```csharp
public readonly struct CinematicAudioCue : IEquatable<CinematicAudioCue>
```

## Constructors

### CinematicAudioCue(long, int)

```csharp
public CinematicAudioCue(long TimeMicroseconds, int AudioCueId)
```

Audio command cue owned by the cinematic sequence.

## Properties

```csharp
public long TimeMicroseconds { get; init; }
public int AudioCueId { get; init; }
```

## Operators

```csharp
public static bool operator !=(CinematicAudioCue left, CinematicAudioCue right)
public static bool operator ==(CinematicAudioCue left, CinematicAudioCue right)
```
