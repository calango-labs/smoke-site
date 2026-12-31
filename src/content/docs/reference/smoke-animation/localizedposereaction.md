---
title: "LocalizedPoseReaction"
description: "Opt-in, allocation-free (after construction) procedural localized pose reaction layer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocalizedPoseReaction.cs)

Opt-in, allocation-free (after construction) procedural localized pose reaction layer. Applies weighted, smoothly enveloped model-space rotational and local translational reactions to a single joint, an ancestor chain, or a [`BoneMask`](/reference/smoke-animation/bonemask/) without replacing the underlying locomotion/action clip or disturbing root motion.

```csharp
public sealed class LocalizedPoseReaction
```

## Constructors

```csharp
public LocalizedPoseReaction(int maxConcurrentReactions = 4)
```

## Properties

```csharp
public int Capacity { get; }
public int ActiveCount { get; }
```

## Methods

### Trigger(in LocalizedPoseReactionSpec)

```csharp
public bool Trigger(in LocalizedPoseReactionSpec spec)
```

Triggers a localized reaction, reusing a free slot or replacing the weakest/oldest slot.

### Step(float)

```csharp
public void Step(float deltaSeconds)
```

Advances all active reaction envelopes by `deltaSeconds`.

### Reset()

```csharp
public void Reset()
```

Immediately stops all active reactions and clears state.

### Apply(Skeleton, Span&lt;JointTransform>, Span&lt;Matrix4x4>, bool)

```csharp
public void Apply(Skeleton skeleton, Span<JointTransform> localPose, Span<Matrix4x4> modelScratch, bool preserveRootJoints = true)
```

Applies all active localized reactions onto `localPose` using caller-owned `modelScratch`. Zero-weight or inactive reactions leave `localPose` untouched.

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`LocalizedPoseReactionSpec`](/reference/smoke-animation/localizedposereactionspec/), [`Skeleton`](/reference/smoke-animation/skeleton/)
