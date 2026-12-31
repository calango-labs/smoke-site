---
title: "LocomotionBlend"
description: "A speed-driven 1D locomotion blend, such as idle, walk and run, with phase-synchronized moving clips."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocomotionBlend.cs)

A speed-driven 1D locomotion blend, such as idle, walk and run, with phase-synchronized moving clips.

```csharp
public sealed class LocomotionBlend
```

[`LocomotionBlend.Advance`](/reference/smoke-animation/locomotionblend/) is stateless and thread-safe. For parallel pose/palette evaluation across worker threads, create one [`LocomotionWorkspace`](/reference/smoke-animation/locomotionworkspace/) per worker and pass it to the workspace overloads. The single-argument overloads reuse an internal workspace and are single-threaded.

## Constructors

```csharp
public LocomotionBlend(Skeleton skeleton, ReadOnlySpan<LocomotionClip> clips, float maxPlaybackRate, float speedResponseTime)
```

## Properties

```csharp
public Skeleton Skeleton { get; }
public ReadOnlySpan<LocomotionClip> Clips { get; }
public BlendSpace1D Space { get; }
public float MaxPlaybackRate { get; }
public float SpeedResponseTime { get; }
```

## Methods

### CreateWorkspace()

```csharp
public LocomotionWorkspace CreateWorkspace()
```

Creates a scratch workspace sized for this blend's skeleton, enabling parallel evaluation.

### Advance(ref LocomotionBlendState, float, float)

```csharp
public void Advance(ref LocomotionBlendState state, float groundSpeed, float deltaSeconds)
```

Advances one character by `deltaSeconds` at an observed `groundSpeed`. Thread-safe and allocation-free.

### GetWeights(float, Span&lt;float>)

```csharp
public void GetWeights(float speed, Span<float> weights)
```

Writes the blend weights for a smoothed speed, one per clip.

### GetClipTime(int, in LocomotionBlendState)

```csharp
public float GetClipTime(int clip, in LocomotionBlendState state)
```

The clip time at which a clip is sampled for `state`.

### EvaluateLocalPose(in LocomotionBlendState, Span&lt;JointTransform>)

```csharp
public void EvaluateLocalPose(in LocomotionBlendState state, Span<JointTransform> localPose)
```

Samples the weighted clips and writes the blended local pose using the internal workspace (single-threaded).

### EvaluateLocalPose(in LocomotionBlendState, Span&lt;JointTransform>, LocomotionWorkspace)

```csharp
public void EvaluateLocalPose(in LocomotionBlendState state, Span<JointTransform> localPose, LocomotionWorkspace workspace)
```

Thread-safe pose evaluation using a caller-owned `workspace`.

### EvaluatePalette(in LocomotionBlendState, Span&lt;Matrix4x4>)

```csharp
public void EvaluatePalette(in LocomotionBlendState state, Span<Matrix4x4> palette)
```

Evaluates the blended pose for `state` into a joint palette (single-threaded).

### EvaluatePalette(in LocomotionBlendState, Span&lt;Matrix4x4>, LocomotionWorkspace)

```csharp
public void EvaluatePalette(in LocomotionBlendState state, Span<Matrix4x4> palette, LocomotionWorkspace workspace)
```

Thread-safe palette evaluation using a caller-owned `workspace`.

## Related types

[`BlendSpace1D`](/reference/smoke-animation/blendspace1d/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`LocomotionBlendState`](/reference/smoke-animation/locomotionblendstate/), [`LocomotionClip`](/reference/smoke-animation/locomotionclip/), [`LocomotionWorkspace`](/reference/smoke-animation/locomotionworkspace/), [`Skeleton`](/reference/smoke-animation/skeleton/)
