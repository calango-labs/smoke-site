---
title: "MotionMatchingDatabase"
description: "Contiguous 15 Hz, 32-float motion matching candidate database with per-feature Z-score normalization computed over valid frames."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/MotionMatchingDatabase.cs)

Contiguous 15 Hz, 32-float motion matching candidate database with per-feature Z-score normalization computed over valid frames. Constant features receive zero inverse standard deviation.

```csharp
public sealed class MotionMatchingDatabase
```

## Constructors

```csharp
public MotionMatchingDatabase(ReadOnlySpan<AnimationClip> clips, ReadOnlySpan<MotionMatchingCandidate> candidates, ReadOnlySpan<float> features, float sampleRateHz = 15)
```

## Fields

```csharp
public const int FeatureDimensions = 32
public const float DefaultSampleRateHz = 15
public const float FutureHorizonSeconds = 0.6
```

## Properties

```csharp
public int ClipCount { get; }
public int CandidateCount { get; }
public float SampleRateHz { get; }
public long EstimatedFeatureBytes { get; }
public ReadOnlySpan<float> Means { get; }
public ReadOnlySpan<float> InvStdDevs { get; }
public ReadOnlySpan<MotionMatchingCandidate> Candidates { get; }
```

## Methods

### FindCandidateIndex(int, float)

```csharp
public int FindCandidateIndex(int clipIndex, float timeSeconds)
```

Maps a clip index and local time to the nearest contiguous candidate index in O(1), or -1 if unavailable.

### BuildFromClips(Skeleton, ReadOnlySpan&lt;AnimationClip>, ReadOnlySpan&lt;MotionPostureTag>, ReadOnlySpan&lt;bool>, float)

```csharp
public static MotionMatchingDatabase BuildFromClips(Skeleton skeleton, ReadOnlySpan<AnimationClip> clips, ReadOnlySpan<MotionPostureTag> postures, ReadOnlySpan<bool> isLooping = default, float sampleRateHz = 15)
```

Samples authored clips at `sampleRateHz` on `skeleton` and extracts the 32-float trajectory, foot, pelvis, and context feature vector in character-facing local space.

Signatures without a description:

```csharp
public AnimationClip GetClip(int clipIndex)
public ref readonly MotionMatchingCandidate GetCandidate(int candidateIndex)
public ReadOnlySpan<float> GetFeatures(int candidateIndex)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`MotionMatchingCandidate`](/reference/smoke-animation/motionmatchingcandidate/), [`MotionPostureTag`](/reference/smoke-animation/motionposturetag/), [`Skeleton`](/reference/smoke-animation/skeleton/)
