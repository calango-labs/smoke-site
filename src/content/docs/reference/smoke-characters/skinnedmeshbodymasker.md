---
title: "SkinnedMeshBodyMasker"
description: "Prunes triangles from a skinned body mesh whose vertices fall inside a garment's opaque UV body mask, eliminating hidden overdraw and sleeve/collar poke-through (Mutable-style body masking)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/SkinnedMeshBodyMasker.cs)

Prunes triangles from a skinned body mesh whose vertices fall inside a garment's opaque UV body mask, eliminating hidden overdraw and sleeve/collar poke-through (Mutable-style body masking).

```csharp
public static class SkinnedMeshBodyMasker
```

## Methods

```csharp
public static SkinnedMeshData RemoveCoveredTriangles(SkinnedMeshData body, ReadOnlySpan<byte> uvMask, int maskWidth, int maskHeight, byte threshold = 128)
```

## Related types

[`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/)
