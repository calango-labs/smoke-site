---
title: "NavigationOcclusionProfile"
description: "The vertical extents the baked terrain adds to line-of-sight tests: how far an obstacle on a surface reaches above it and how thick a deck is below its top."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavigationOcclusion.cs)

The vertical extents the baked terrain adds to line-of-sight tests: how far an obstacle on a surface reaches above it and how thick a deck is below its top.

```csharp
public readonly struct NavigationOcclusionProfile : IEquatable<NavigationOcclusionProfile>
```

## Constructors

### NavigationOcclusionProfile(float, int)

```csharp
public NavigationOcclusionProfile(float ObstacleHeight, int DeckThickness)
```

The vertical extents the baked terrain adds to line-of-sight tests: how far an obstacle on a surface reaches above it and how thick a deck is below its top.

- `ObstacleHeight`: The height above a blocked surface, in world cell units, that the obstacle occupies.
- `DeckThickness`: The thickness, in [`HeightfieldLayout.HeightUnit`](/reference/smoke-navigation/heightfieldlayout/) units, of an upper-level surface below its top.

## Properties

### ObstacleHeight

```csharp
public float ObstacleHeight { get; init; }
```

The height above a blocked surface, in world cell units, that the obstacle occupies.

### DeckThickness

```csharp
public int DeckThickness { get; init; }
```

The thickness, in [`HeightfieldLayout.HeightUnit`](/reference/smoke-navigation/heightfieldlayout/) units, of an upper-level surface below its top.

## Operators

```csharp
public static bool operator !=(NavigationOcclusionProfile left, NavigationOcclusionProfile right)
public static bool operator ==(NavigationOcclusionProfile left, NavigationOcclusionProfile right)
```
