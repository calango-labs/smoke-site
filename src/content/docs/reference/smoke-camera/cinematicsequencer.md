---
title: "CinematicSequencer"
description: "Opt-in 3D cinematic sequence player with typed camera/clip/audio/subtitle/event tracks, smooth interpolation + hard cuts, deterministic coincident-key priority, safe camera and reference-counted input lock restoration, skip-with-state-convergence, and checkpoint support."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

Opt-in 3D cinematic sequence player with typed camera/clip/audio/subtitle/event tracks, smooth interpolation + hard cuts, deterministic coincident-key priority, safe camera and reference-counted input lock restoration, skip-with-state-convergence, and checkpoint support.

```csharp
public sealed class CinematicSequencer : ISaveParticipant
```

## Constructors

```csharp
public CinematicSequencer(InputLockCoordinator? inputLocks = null, string saveSectionId = "world.cinematic")
```

## Properties

### SectionId

```csharp
public string SectionId { get; }
```

Stable identifier used to match this section on load (e.g., "player.inventory", "world.chunks").

### SchemaVersion

```csharp
public uint SchemaVersion { get; }
```

Schema version of this section's binary payload.

Signatures without a description:

```csharp
public CinematicPlaybackState State { get; }
public long CurrentTimeMicroseconds { get; }
public bool IsActive { get; }
public int? ActiveSequenceId { get; }
```

## Methods

### Play(CinematicSequenceDefinition, in Camera3D, in CinematicSinks)

```csharp
public void Play(CinematicSequenceDefinition sequence, in Camera3D currentCamera, in CinematicSinks sinks = default)
```

Starts playing `sequence`, saving `currentCamera` and acquiring an input lock.

### Step(long, in CinematicSinks)

```csharp
public void Step(long deltaMicroseconds, in CinematicSinks sinks = default)
```

Advances playback by `deltaMicroseconds` (clamping large deltas cleanly to duration).

### Seek(long, in CinematicSinks)

```csharp
public void Seek(long targetTimeMicroseconds, in CinematicSinks sinks = default)
```

Seeks forward or backward to `targetTimeMicroseconds` and updates camera pose.

### Skip(in CinematicSinks)

```csharp
public void Skip(in CinematicSinks sinks = default)
```

Skips to the end: dispatches each remaining `ApplyOnSkip == true` event exactly once, discards temporary effects (audio/subtitles/non-persistent events), and restores camera + input locks.

### Cancel(in CinematicSinks)

```csharp
public void Cancel(in CinematicSinks sinks = default)
```

Cancels playback immediately without applying remaining events, stopping cinematic audio/subtitles and restoring camera + input.

Signatures without a description:

```csharp
public void Pause()
public void Resume()
public bool CancelIfOwnerTagMatches(int ownerTag, in CinematicSinks sinks = default)
public void WriteState(BinaryWriter writer)
public void ReadState(BinaryReader reader, uint schemaVersion)
```

## Related types

[`CinematicPlaybackState`](/reference/smoke-camera/cinematicplaybackstate/), [`CinematicSequenceDefinition`](/reference/smoke-camera/cinematicsequencedefinition/), [`CinematicSinks`](/reference/smoke-camera/cinematicsinks/), [`InputLockCoordinator`](/reference/smoke-camera/inputlockcoordinator/), [`Camera3D`](/reference/smoke-mathematics/camera3d/), [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/)
