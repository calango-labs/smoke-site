---
title: "GroundFootprintCatalog"
description: "The ground plan of solid static geometry (floors, slabs, walls) as oriented rectangles on X/Z, bucketed on a coarse grid so a world-wide sampler can ask whether a point lies under one."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/GroundFootprintCatalog.cs)

The ground plan of solid static geometry (floors, slabs, walls) as oriented rectangles on X/Z, bucketed on a coarse grid so a world-wide sampler can ask whether a point lies under one. Build it once at load; queries are read-only and thread-safe.

```csharp
public sealed class GroundFootprintCatalog
```

## Constructors

```csharp
public GroundFootprintCatalog()
```

## Properties

```csharp
public int Count { get; }
```

## Methods

### AddBox(Vector3, Vector3, Quaternion)

```csharp
public void AddBox(Vector3 center, Vector3 halfExtents, Quaternion rotation)
```

Adds the ground plan of a box: its center, half size and rotation, all in world space.

### Covers(float, float, float)

```csharp
public bool Covers(float x, float z, float margin = 0)
```

True when (`x`, `z`) lies within `margin` metres of a footprint.
