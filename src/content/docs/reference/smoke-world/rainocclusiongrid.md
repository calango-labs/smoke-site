---
title: "RainOcclusionGrid"
description: "Measures the rain occlusion map around the camera with downward rays against the static world: the same collision that stops the rain drops, so floors under a roof stay dry."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SurfaceWetness.cs)

Measures the rain occlusion map around the camera with downward rays against the static world: the same collision that stops the rain drops, so floors under a roof stay dry. Cells keep their world coordinates wrapped into the map, so a camera that moves only measures the cells it uncovers. Rays per frame are capped; unmeasured cells count as covered.

```csharp
public sealed class RainOcclusionGrid
```

## Constructors

```csharp
public RainOcclusionGrid()
public RainOcclusionGrid(int resolution)
```

## Properties

### Resolution

```csharp
public int Resolution { get; }
```

Cells per side of this occlusion window.

### Heights

```csharp
public ReadOnlySpan<float> Heights { get; }
```

The map, laid out as [`RainOcclusionLayout`](/reference/smoke-graphics-abstractions/rainocclusionlayout/) describes.

### Center

```csharp
public Vector3 Center { get; }
```

The centre of the window the last update measured.

### PendingCells

```csharp
public int PendingCells { get; }
```

Cells of the current window not measured yet.

## Methods

### InvalidateAll()

```csharp
public void InvalidateAll()
```

Marks every cell unmeasured and clears cached heights so the window fills again from scratch.

### InvalidateBounds(Vector3, Vector3)

```csharp
public void InvalidateBounds(Vector3 min, Vector3 max)
```

Marks currently measured cells overlapping the horizontal bounds \[`min`, `max`\] for re-measurement while keeping their previous heights until replaced (preventing one-frame wet/dry flashes).

### Update(IRaycastSource, Vector3, int, int)

```csharp
public int Update(IRaycastSource physics, Vector3 center, int rayBudget, int refreshBudget = 0)
```

Measures up to `rayBudget` cells of the window around `center` that do not hold their world cell yet, then spends up to `refreshBudget` rays measuring cells again, in turn, so the map follows doors and wreckage. Returns the number of rays cast; the map changed when it is above zero.

## Related types

[`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
