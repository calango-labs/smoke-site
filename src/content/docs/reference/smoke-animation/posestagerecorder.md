---
title: "PoseStageRecorder"
description: "Opt-in, allocation-free ring buffer recorder inspired by UE5 Pose Watch and Rewind Debugger."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseStageTrace.cs)

Opt-in, allocation-free ring buffer recorder inspired by UE5 Pose Watch and Rewind Debugger. Captures stage-by-stage joint deltas so AI agents and developers can pinpoint the exact first stage, frame, and joint where a discontinuity or jump occurred.

```csharp
public sealed class PoseStageRecorder
```

## Constructors

```csharp
public PoseStageRecorder(int jointCount, int capacity = 2048)
```

## Properties

```csharp
public int JointCount { get; }
public int Count { get; }
public int Capacity { get; }
```

## Methods

### RecordStage(Skeleton, int, string, ReadOnlySpan&lt;JointTransform>, string?)

```csharp
public PoseStageSample RecordStage(Skeleton skeleton, int frame, string stageName, ReadOnlySpan<JointTransform> pose, string? detail = null)
```

Records the pose after `stageName` and computes peak delta vs the previous stage.

### GetChronological(int)

```csharp
public PoseStageSample GetChronological(int index)
```

Reads a recorded sample in chronological order (0 = oldest retained sample).

### TryFindFirstDivergentStage(float, float, out PoseStageSample)

```csharp
public bool TryFindFirstDivergentStage(float positionJumpThresholdMm, float angleJumpThresholdDeg, out PoseStageSample divergent)
```

Finds the first recorded stage whose delta against the previous stage exceeds either threshold.

Signatures without a description:

```csharp
public void Clear()
public void BeginFrame()
```

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`PoseStageSample`](/reference/smoke-animation/posestagesample/), [`Skeleton`](/reference/smoke-animation/skeleton/)
