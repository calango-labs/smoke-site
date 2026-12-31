---
title: "NavigationOcclusion"
description: "Segment queries against the baked terrain and obstacle overlay of a TiledNavigation, without acquiring a tile."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavigationOcclusion.cs)

Segment queries against the baked terrain and obstacle overlay of a [`TiledNavigation`](/reference/smoke-navigation/tilednavigation/), without acquiring a tile. Closed columns and the world outside the grid block at any height, as walls do.

```csharp
public static class NavigationOcclusion
```

## Methods

### HasClearSegment(TiledNavigation, Vector3, Vector3, in NavigationOcclusionProfile)

```csharp
public static bool HasClearSegment(TiledNavigation navigation, Vector3 start, Vector3 end, in NavigationOcclusionProfile profile)
```

Whether the segment from `start` to `end`, in world cell units with Y up, crosses no column that occludes it. Returns `false` at the first occluding column.

### TryFindOcclusion(TiledNavigation, Vector3, Vector3, int, in NavigationOcclusionProfile, out float)

```csharp
public static bool TryFindOcclusion(TiledNavigation navigation, Vector3 start, Vector3 end, int ignoredRegion, in NavigationOcclusionProfile profile, out float fraction)
```

Finds where the baked terrain of regions other than `ignoredRegion` first blocks the segment from `start` to `end`, in world cell units. The column holding `end` is not tested, so a target standing on the ground is not hidden by it. Returns the segment fraction at which the blocking column is entered. Closed columns block at any height, as they do for sight.

### Occludes(TiledNavigation, int, int, float, float, in NavigationOcclusionProfile)

```csharp
public static bool Occludes(TiledNavigation navigation, int x, int z, float low, float high, in NavigationOcclusionProfile profile)
```

Whether the vertical span `low` to `high` over one world column is blocked by terrain.

## Related types

[`NavigationOcclusionProfile`](/reference/smoke-navigation/navigationocclusionprofile/), [`TiledNavigation`](/reference/smoke-navigation/tilednavigation/)
