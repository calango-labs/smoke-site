---
title: "DirectionalLocomotion"
description: "Movement in any direction while the character faces another, made of one speed blend per direction."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/DirectionalLocomotion.cs)

Movement in any direction while the character faces another, made of one speed blend per direction.

```csharp
public sealed class DirectionalLocomotion
```

Diagonals need no clips of their own. Two directions are mixed so that their weighted strides add up to the velocity, which keeps the planted feet on the ground.

All clips share one phase. Author them with the same foot landing at the same normalized time. Advance and evaluation do not allocate. They are thread-safe with one [`LocomotionWorkspace`](/reference/smoke-animation/locomotionworkspace/) per thread.

## Constructors

### DirectionalLocomotion(LocomotionBlend, LocomotionBlend, LocomotionBlend, LocomotionBlend)

```csharp
public DirectionalLocomotion(LocomotionBlend forward, LocomotionBlend back, LocomotionBlend left, LocomotionBlend right)
```

- `forward`: Clips that move toward +Z, the front of the model. Its response time smooths the velocity.
- `back`: Clips that move toward -Z.
- `left`: Clips that move toward +X, which is the left of a character that looks along +Z.
- `right`: Clips that move toward -X.
- Throws `ArgumentException`: The blends have different skeletons, or do not start with the same stationary clip.

## Properties

```csharp
public LocomotionBlend Forward { get; }
public LocomotionBlend Back { get; }
public LocomotionBlend Left { get; }
public LocomotionBlend Right { get; }
```

## Methods

### Advance(ref DirectionalLocomotionState, Vector2, float)

```csharp
public void Advance(ref DirectionalLocomotionState state, Vector2 velocity, float deltaSeconds)
```

Advances one character that moves at `velocity`: X to its left and Y forward, in model units per second.

### EvaluateLocalPose(in DirectionalLocomotionState, Span&lt;JointTransform>, LocomotionWorkspace)

```csharp
public void EvaluateLocalPose(in DirectionalLocomotionState state, Span<JointTransform> localPose, LocomotionWorkspace workspace)
```

Samples the clips of up to two directions and writes the blended local pose.

## Related types

[`DirectionalLocomotionState`](/reference/smoke-animation/directionallocomotionstate/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`LocomotionBlend`](/reference/smoke-animation/locomotionblend/), [`LocomotionWorkspace`](/reference/smoke-animation/locomotionworkspace/)
