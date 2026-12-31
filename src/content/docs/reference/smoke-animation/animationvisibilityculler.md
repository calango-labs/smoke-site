---
title: "AnimationVisibilityCuller"
description: "Zero-allocation visibility and distance pre-culler so off-screen or distant characters skip CPU pose evaluation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationVisibilityCuller.cs)

Zero-allocation visibility and distance pre-culler so off-screen or distant characters skip CPU pose evaluation.

```csharp
public static class AnimationVisibilityCuller
```

## Methods

### SelectVisible(ReadOnlySpan&lt;AnimationCullBounds>, ReadOnlySpan&lt;Plane>, Vector3, float, Span&lt;int>)

```csharp
public static int SelectVisible(ReadOnlySpan<AnimationCullBounds> bounds, ReadOnlySpan<Plane> frustumPlanes, Vector3 eyePosition, float maxDistance, Span<int> visibleIndices)
```

Selects indices from `bounds` within `maxDistance` of `eyePosition` and inside all `frustumPlanes`, writing into `visibleIndices` without allocating.

## Related types

[`AnimationCullBounds`](/reference/smoke-animation/animationcullbounds/)
