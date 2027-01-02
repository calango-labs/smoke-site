---
title: "HearingRange"
description: "Omnidirectional hearing range for a planar or spatial simulation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Perception/HearingRange.cs)

Omnidirectional hearing range for a planar or spatial simulation. The caller handles sound occlusion.

```csharp
public readonly struct HearingRange
```

## Constructors

### HearingRange(float)

```csharp
public HearingRange(float radius)
```

- `radius`: Maximum audible distance in the caller's world units.

## Properties

### Radius

```csharp
public float Radius { get; }
```

Farthest distance heard.

## Methods

### WithRadiusScale(float)

```csharp
public HearingRange WithRadiusScale(float multiplier)
```

Returns a range with the radius scaled by a finite, non-negative multiplier.

### Contains(Vector2)

```csharp
public bool Contains(Vector2 offset)
```

Tests an offset from the listener to a sound on a plane.

### Contains(Vector3)

```csharp
public bool Contains(Vector3 offset)
```

Tests an offset from the listener to a sound in three dimensions.
