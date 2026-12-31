---
title: "AnimationBinding"
description: "Resolves an authored clip binding during asset preparation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AnimationBinding.cs)

Resolves an authored clip binding during asset preparation.

```csharp
public static class AnimationBinding
```

## Methods

```csharp
public static ResolvedAnimationBinding Resolve(string manifestPath, string expectedSlot, Func<string, AnimationPack>? loadPack = null)
```

## Related types

[`AnimationPack`](/reference/smoke-assets/animationpack/), [`ResolvedAnimationBinding`](/reference/smoke-assets/resolvedanimationbinding/)
