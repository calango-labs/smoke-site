---
title: "CinematicSubtitleCue"
description: "Subtitle display cue owned by the cinematic sequence."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

Subtitle display cue owned by the cinematic sequence.

```csharp
public readonly struct CinematicSubtitleCue : IEquatable<CinematicSubtitleCue>
```

## Constructors

### CinematicSubtitleCue(long, long, int)

```csharp
public CinematicSubtitleCue(long TimeMicroseconds, long DurationMicroseconds, int SubtitleId)
```

Subtitle display cue owned by the cinematic sequence.

## Properties

```csharp
public long TimeMicroseconds { get; init; }
public long DurationMicroseconds { get; init; }
public int SubtitleId { get; init; }
```

## Operators

```csharp
public static bool operator !=(CinematicSubtitleCue left, CinematicSubtitleCue right)
public static bool operator ==(CinematicSubtitleCue left, CinematicSubtitleCue right)
```
