---
title: "PoseTrackRecorder"
description: "Records one body's pose over fixed simulation steps into storage reserved up front, for time-trial ghosts and replays."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Persistence/PoseTrackRecorder.cs)

Records one body's pose over fixed simulation steps into storage reserved up front, for time-trial ghosts and replays. Call [`PoseTrackRecorder.TryAppend`](/reference/smoke-persistence/posetrackrecorder/) once per step, starting with the pose at time zero.

```csharp
public sealed class PoseTrackRecorder
```

## Constructors

### PoseTrackRecorder(float, int, int, float)

```csharp
public PoseTrackRecorder(float stepSeconds, int stepsPerSample, int channelCount, float maxDurationSeconds)
```

- `stepSeconds`: Length of one fixed step, at most one second.
- `stepsPerSample`: Steps between stored samples, such as 6 for ten samples per second at 60 Hz.
- `channelCount`: Caller-defined values per sample, such as steer or wheel spin; may be zero.
- `maxDurationSeconds`: Longest recording; its storage is allocated here.

## Properties

### Duration

```csharp
public float Duration { get; }
```

Time of the last appended pose, in seconds from the first.

### IsFull

```csharp
public bool IsFull { get; }
```

Set once an append was refused; only [`PoseTrackRecorder.Reset`](/reference/smoke-persistence/posetrackrecorder/) clears it.

Signatures without a description:

```csharp
public int ChannelCount { get; }
```

## Methods

### MarkDiscontinuity()

```csharp
public void MarkDiscontinuity()
```

Marks the next appended pose as a jump, such as a respawn, so playback does not slide towards it.

### TryAppend(Vector3, Quaternion, ReadOnlySpan&lt;float>)

```csharp
public bool TryAppend(Vector3 position, Quaternion orientation, ReadOnlySpan<float> channels = default)
```

Records the pose after one fixed step. Does not allocate.

- Returns: False, recording nothing, when the maximum duration or the sample storage (32 samples are spare for discontinuities) is used up. What was recorded stays available.

### ToTrack()

```csharp
public PoseTrack ToTrack()
```

Copies the recording into an immutable track ending exactly on the last appended pose. Allocates, and leaves the recorder as it was.

### Reset()

```csharp
public void Reset()
```

Discards the recording for the next lap, keeping the storage.

## Related types

[`PoseTrack`](/reference/smoke-persistence/posetrack/)
