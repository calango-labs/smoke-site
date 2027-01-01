---
title: "AnimationClip"
description: "A named set of joint tracks for one skeleton."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationClip.cs)

A named set of joint tracks for one skeleton.

```csharp
public sealed class AnimationClip
```

Each joint and path has at most one track. Joints and paths without a track keep the pose supplied to [`AnimationClip.Sample`](/reference/smoke-animation/animationclip/), normally the skeleton's rest pose. The duration is the last key time across all tracks.

## Constructors

```csharp
public AnimationClip(string name, int jointCount, ReadOnlySpan<AnimationTrack> tracks, ClipMotionMetadata? metadata = null)
```

## Properties

### SkeletonLayout

```csharp
public ulong? SkeletonLayout { get; init; }
```

The [`Skeleton.Layout`](/reference/smoke-animation/skeleton/) that the clip was made for, or null when its source did not name the joints.

Signatures without a description:

```csharp
public string Name { get; }
public int JointCount { get; }
public float Duration { get; }
public ClipMotionMetadata? Metadata { get; }
public ReadOnlySpan<AnimationTrack> Tracks { get; }
```

## Methods

### WithMetadata(ClipMotionMetadata?)

```csharp
public AnimationClip WithMetadata(ClipMotionMetadata? metadata)
```

Returns a clip sharing the validated track arrays with updated [`AnimationClip.Metadata`](/reference/smoke-animation/animationclip/).

### WrapTime(float)

```csharp
public float WrapTime(float time)
```

Maps any finite time to the looping clip interval \[0, Duration).

### Sample(float, Span&lt;JointTransform>)

```csharp
public void Sample(float time, Span<JointTransform> pose)
```

Overwrites the animated components of `pose` with the clip sampled at `time`.

The time is clip-local and is not wrapped; use [`AnimationClip.WrapTime`](/reference/smoke-animation/animationclip/) to loop. This method does not allocate.

### SampleSingleJoint(int, float, in JointTransform)

```csharp
public JointTransform SampleSingleJoint(int jointIndex, float time, in JointTransform restTransform)
```

Samples only the tracks belonging to `jointIndex`, avoiding full-skeleton evaluation.

## Related types

[`AnimationTrack`](/reference/smoke-animation/animationtrack/), [`ClipMotionMetadata`](/reference/smoke-animation/clipmotionmetadata/), [`JointTransform`](/reference/smoke-animation/jointtransform/)
