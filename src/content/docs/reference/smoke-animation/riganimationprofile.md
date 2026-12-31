---
title: "RigAnimationProfile"
description: "Resolves catalog slots once against a skeleton."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/RigAnimationProfile.cs)

Resolves catalog slots once against a skeleton. Missing clips leave an empty slot for the caller's fallback.

```csharp
public sealed class RigAnimationProfile
```

## Constructors

```csharp
public RigAnimationProfile(Skeleton skeleton, int clipCount, ReadOnlySpan<RigClipBinding> bindings, Func<string, AnimationClip?> resolve, ReadOnlySpan<RigSocketBinding> sockets, Action<string> report)
```

## Properties

```csharp
public Skeleton Skeleton { get; }
public AnimationClip? this[int id] { get; }
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`RigClipBinding`](/reference/smoke-animation/rigclipbinding/), [`RigSocketBinding`](/reference/smoke-animation/rigsocketbinding/), [`Skeleton`](/reference/smoke-animation/skeleton/)
