---
title: "PoseTrack"
description: "An immutable recording of one body's pose and caller-defined float channels, made by PoseTrackRecorder or PoseTrack.Load."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Persistence/PoseTrack.Serialization.cs)

An immutable recording of one body's pose and caller-defined float channels, made by [`PoseTrackRecorder`](/reference/smoke-persistence/posetrackrecorder/) or [`PoseTrack.Load`](/reference/smoke-persistence/posetrack/). Playback keeps no cursor, so any number of players may share one track, also across threads.

```csharp
public sealed class PoseTrack
```

Positions are held and saved in millimetres, orientations as the three smallest quaternion components in 15 bits each (below 0.01 degrees of error) and channels as exact floats. A loaded track plays exactly like the saved one.

## Fields

### MaxChannels

```csharp
public const int MaxChannels = 16
```

Largest number of channels per sample.

### MaxSamples

```csharp
public const int MaxSamples = 360000
```

Largest number of stored samples, ten hours at ten samples per second.

### MaxCoordinate

```csharp
public const float MaxCoordinate = 1000000
```

Largest recordable distance from the origin along any axis, in metres.

## Properties

### Duration

```csharp
public float Duration { get; }
```

Time of the final sample, in seconds from the first.

Signatures without a description:

```csharp
public int ChannelCount { get; }
```

## Methods

### Sample(float, Span&lt;float>)

```csharp
public (Vector3 Position, Quaternion Orientation) Sample(float time, Span<float> channels = default)
```

Returns the pose at `time` seconds, clamped to the track. Positions follow a cubic through the neighbouring samples, orientations take the shortest arc and channels are linear, so record angles unwrapped. Across a discontinuity the earlier pose holds until the later one is due. Does not allocate.

- `channels`: Receives the first [`PoseTrack.ChannelCount`](/reference/smoke-persistence/posetrack/) values; pass an empty span to read only the pose.

### Save(BinaryWriter)

```csharp
public void Save(BinaryWriter writer)
```

Writes the track in its versioned binary form.

### Load(BinaryReader)

```csharp
public static PoseTrack Load(BinaryReader reader)
```

Reads a track written by [`PoseTrack.Save`](/reference/smoke-persistence/posetrack/), leaving the reader after it. The input is untrusted: memory grows with the data actually present, and every value is checked.

- Throws `InvalidDataException`: The data is truncated, corrupt or of an unknown version.
