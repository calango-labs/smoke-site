---
title: "CinematicClipCue"
description: "Authored animation clip playback cue (no procedural skeletal timelines)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

Authored animation clip playback cue (no procedural skeletal timelines).

```csharp
public readonly struct CinematicClipCue : IEquatable<CinematicClipCue>
```

## Constructors

### CinematicClipCue(long, int, int)

```csharp
public CinematicClipCue(long TimeMicroseconds, int ClipId, int ActorId)
```

Authored animation clip playback cue (no procedural skeletal timelines).

## Properties

```csharp
public long TimeMicroseconds { get; init; }
public int ClipId { get; init; }
public int ActorId { get; init; }
```

## Operators

```csharp
public static bool operator !=(CinematicClipCue left, CinematicClipCue right)
public static bool operator ==(CinematicClipCue left, CinematicClipCue right)
```
