---
title: "ClothCapsule"
description: "A capsule that cloth cannot enter, such as a limb or the torso of a character."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/ClothSimulation.cs)

A capsule that cloth cannot enter, such as a limb or the torso of a character. Equal ends make a sphere.

```csharp
public readonly struct ClothCapsule : IEquatable<ClothCapsule>
```

## Constructors

### ClothCapsule(Vector3, Vector3, float)

```csharp
public ClothCapsule(Vector3 PointA, Vector3 PointB, float Radius)
```

A capsule that cloth cannot enter, such as a limb or the torso of a character. Equal ends make a sphere.

## Properties

```csharp
public Vector3 PointA { get; init; }
public Vector3 PointB { get; init; }
public float Radius { get; init; }
```

## Operators

```csharp
public static bool operator !=(ClothCapsule left, ClothCapsule right)
public static bool operator ==(ClothCapsule left, ClothCapsule right)
```
