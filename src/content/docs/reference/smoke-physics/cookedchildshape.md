---
title: "CookedChildShape"
description: "A single primitive child inside a cooked CookedShapeKind.Compound shape."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CookedCollisionShape.cs)

A single primitive child inside a cooked [`CookedShapeKind.Compound`](/reference/smoke-physics/cookedshapekind/) shape.

```csharp
public readonly struct CookedChildShape : IEquatable<CookedChildShape>
```

## Constructors

### CookedChildShape(CookedShapeKind, Vector3, Quaternion, Vector3)

```csharp
public CookedChildShape(CookedShapeKind Kind, Vector3 LocalPosition, Quaternion LocalOrientation, Vector3 Dimensions)
```

A single primitive child inside a cooked [`CookedShapeKind.Compound`](/reference/smoke-physics/cookedshapekind/) shape.

## Properties

```csharp
public CookedShapeKind Kind { get; init; }
public Vector3 LocalPosition { get; init; }
public Quaternion LocalOrientation { get; init; }
public Vector3 Dimensions { get; init; }
```

## Operators

```csharp
public static bool operator !=(CookedChildShape left, CookedChildShape right)
public static bool operator ==(CookedChildShape left, CookedChildShape right)
```

## Related types

[`CookedShapeKind`](/reference/smoke-physics/cookedshapekind/)
