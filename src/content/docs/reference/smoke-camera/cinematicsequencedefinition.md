---
title: "CinematicSequenceDefinition"
description: "Immutable definition of a multi-track 3D cinematic sequence."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

Immutable definition of a multi-track 3D cinematic sequence. All tracks are optional.

```csharp
public sealed class CinematicSequenceDefinition
```

## Constructors

```csharp
public CinematicSequenceDefinition(int sequenceId, long durationMicroseconds, ReadOnlySpan<CinematicCameraKey> cameraKeys = default, ReadOnlySpan<CinematicClipCue> clipCues = default, ReadOnlySpan<CinematicAudioCue> audioCues = default, ReadOnlySpan<CinematicSubtitleCue> subtitleCues = default, ReadOnlySpan<CinematicEventCue> eventCues = default, int ownerTag = 0)
```

## Properties

```csharp
public int SequenceId { get; }
public long DurationMicroseconds { get; }
public int OwnerTag { get; }
public CinematicCameraKey[] CameraKeys { get; }
public CinematicClipCue[] ClipCues { get; }
public CinematicAudioCue[] AudioCues { get; }
public CinematicSubtitleCue[] SubtitleCues { get; }
public CinematicEventCue[] EventCues { get; }
```

## Related types

[`CinematicAudioCue`](/reference/smoke-camera/cinematicaudiocue/), [`CinematicCameraKey`](/reference/smoke-camera/cinematiccamerakey/), [`CinematicClipCue`](/reference/smoke-camera/cinematicclipcue/), [`CinematicEventCue`](/reference/smoke-camera/cinematiceventcue/), [`CinematicSubtitleCue`](/reference/smoke-camera/cinematicsubtitlecue/)
