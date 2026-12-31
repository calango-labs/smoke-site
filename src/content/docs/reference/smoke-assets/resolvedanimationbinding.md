---
title: "ResolvedAnimationBinding"
description: "Public struct in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AnimationBinding.cs)

```csharp
public readonly struct ResolvedAnimationBinding : IEquatable<ResolvedAnimationBinding>
```

## Constructors

```csharp
public ResolvedAnimationBinding(string Slot, string ManifestPath, string SourcePath, string PackPath, AnimationPack Pack, AnimationClip Clip)
```

## Properties

```csharp
public string Slot { get; init; }
public string ManifestPath { get; init; }
public string SourcePath { get; init; }
public string PackPath { get; init; }
public AnimationPack Pack { get; init; }
public AnimationClip Clip { get; init; }
```

## Operators

```csharp
public static bool operator !=(ResolvedAnimationBinding left, ResolvedAnimationBinding right)
public static bool operator ==(ResolvedAnimationBinding left, ResolvedAnimationBinding right)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`AnimationPack`](/reference/smoke-assets/animationpack/)
