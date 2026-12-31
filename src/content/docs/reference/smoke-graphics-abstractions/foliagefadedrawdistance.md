---
title: "FoliageFadeDrawDistance"
description: "Finds a conservative near cutoff for instanced foliage cards using the viewport foliage vertex shader."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/FoliageFadeDrawDistance.cs)

Finds a conservative near cutoff for instanced foliage cards using the viewport foliage vertex shader.

```csharp
public static class FoliageFadeDrawDistance
```

## Methods

### ForInstancedCards(MeshData, float)

```csharp
public static MeshDistanceRange ForInstancedCards(MeshData mesh, float maximum)
```

Retains the caller's far cutoff. Apply this range only to color-only instances in a world-space viewport camera.

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshDistanceRange`](/reference/smoke-graphics-abstractions/meshdistancerange/)
