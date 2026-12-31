---
title: "AnimationStateGraphRuntime"
description: "Zero-allocation runtime instance evaluating an AnimationStateGraph with smooth crossfades."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationStateGraph.cs)

Zero-allocation runtime instance evaluating an [`AnimationStateGraph`](/reference/smoke-animation/animationstategraph/) with smooth crossfades.

```csharp
public sealed class AnimationStateGraphRuntime
```

## Constructors

```csharp
public AnimationStateGraphRuntime(AnimationStateGraph graph)
```

## Properties

```csharp
public int CurrentStateIndex { get; }
public string CurrentStateName { get; }
public float CurrentStateTime { get; }
public bool IsTransitioning { get; }
```

## Methods

### Reset()

```csharp
public void Reset()
```

Restarts the default state, clearing parameters and any pending crossfade.

### UpdateAndSample(Skeleton, float, Span&lt;JointTransform>, Span&lt;JointTransform>)

```csharp
public void UpdateAndSample(Skeleton skeleton, float deltaSeconds, Span<JointTransform> poseOut, Span<JointTransform> blendScratch)
```

Evaluates transitions, advances state clocks, and writes the blended local pose into `poseOut` with zero heap allocations.

Signatures without a description:

```csharp
public void SetParameter(int index, float value)
public float GetParameter(int index)
public void ForceState(int stateIndex, float crossfadeSeconds = 0)
```

## Related types

[`AnimationStateGraph`](/reference/smoke-animation/animationstategraph/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
