---
title: "UprightCapsule"
description: "An upright capsule defined by feet position, total height, and radius in a Y-up world."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/Primitives3.cs)

An upright capsule defined by feet position, total height, and radius in a Y-up world.

```csharp
public readonly struct UprightCapsule : IEquatable<UprightCapsule>
```

## Constructors

```csharp
public UprightCapsule(Vector3 feetPosition, float height, float radius)
```

## Properties

```csharp
public Vector3 FeetPosition { get; }
public float Height { get; }
public float Radius { get; }
```

## Methods

### Overlaps(in UprightCapsule, float)

```csharp
public bool Overlaps(in UprightCapsule other, float clearance = 0)
```

Tests whether two upright capsules overlap.

## Operators

```csharp
public static bool operator !=(UprightCapsule left, UprightCapsule right)
public static bool operator ==(UprightCapsule left, UprightCapsule right)
```
