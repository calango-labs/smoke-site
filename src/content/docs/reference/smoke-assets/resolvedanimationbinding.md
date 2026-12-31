---
title: "ResolvedAnimationBinding"
description: "Public struct in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/AnimationBinding.cs)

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
