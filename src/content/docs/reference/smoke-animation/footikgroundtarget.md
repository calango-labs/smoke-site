---
title: "FootIkGroundTarget"
description: "Ground contact sample in character model space for one foot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/FootIkSolver.cs)

Ground contact sample in character model space for one foot.

```csharp
public readonly struct FootIkGroundTarget : IEquatable<FootIkGroundTarget>
```

## Constructors

### FootIkGroundTarget(bool, float, Vector3, float, float, Vector2?)

```csharp
public FootIkGroundTarget(bool HasGround, float GroundYModelSpace, Vector3 GroundNormalModelSpace, float FootSoleHeightOffset = 0.08, float Weight = 1, Vector2? FootHorizontalModelSpace = null)
```

Ground contact sample in character model space for one foot.

## Properties

```csharp
public bool HasGround { get; init; }
public float GroundYModelSpace { get; init; }
public Vector3 GroundNormalModelSpace { get; init; }
public float FootSoleHeightOffset { get; init; }
public float Weight { get; init; }
public Vector2? FootHorizontalModelSpace { get; init; }
```

## Operators

```csharp
public static bool operator !=(FootIkGroundTarget left, FootIkGroundTarget right)
public static bool operator ==(FootIkGroundTarget left, FootIkGroundTarget right)
```
