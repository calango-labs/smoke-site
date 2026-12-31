---
title: "ArticulatedBodyDescriptor"
description: "Immutable physical specification of a single rigid body segment in an articulated rig."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ArticulatedRigDefinition.cs)

Immutable physical specification of a single rigid body segment in an articulated rig.

```csharp
public readonly struct ArticulatedBodyDescriptor : IEquatable<ArticulatedBodyDescriptor>
```

## Constructors

### ArticulatedBodyDescriptor(ArticulatedBodyShapeKind, Vector3, float, Vector3, Quaternion, bool)

```csharp
public ArticulatedBodyDescriptor(ArticulatedBodyShapeKind ShapeKind, Vector3 Dimensions, float Mass, Vector3 RestLocalPosition, Quaternion RestLocalOrientation, bool ContinuousCollision = false)
```

Immutable physical specification of a single rigid body segment in an articulated rig.

## Properties

```csharp
public ArticulatedBodyShapeKind ShapeKind { get; init; }
public Vector3 Dimensions { get; init; }
public float Mass { get; init; }
public Vector3 RestLocalPosition { get; init; }
public Quaternion RestLocalOrientation { get; init; }
public bool ContinuousCollision { get; init; }
```

## Methods

### Box(Vector3, float, Vector3, Quaternion?, bool)

```csharp
public static ArticulatedBodyDescriptor Box(Vector3 size, float mass, Vector3 restLocalPosition, Quaternion? restLocalOrientation = null, bool continuousCollision = false)
```

Creates a box body descriptor with full extents `size` in metres.

### Capsule(float, float, float, Vector3, Quaternion?, bool)

```csharp
public static ArticulatedBodyDescriptor Capsule(float radius, float cylinderLength, float mass, Vector3 restLocalPosition, Quaternion? restLocalOrientation = null, bool continuousCollision = false)
```

Creates a capsule body descriptor with `radius` and `cylinderLength` in metres.

### Sphere(float, float, Vector3, Quaternion?, bool)

```csharp
public static ArticulatedBodyDescriptor Sphere(float radius, float mass, Vector3 restLocalPosition, Quaternion? restLocalOrientation = null, bool continuousCollision = false)
```

Creates a sphere body descriptor with `radius` in metres.

## Operators

```csharp
public static bool operator !=(ArticulatedBodyDescriptor left, ArticulatedBodyDescriptor right)
public static bool operator ==(ArticulatedBodyDescriptor left, ArticulatedBodyDescriptor right)
```

## Related types

[`ArticulatedBodyShapeKind`](/reference/smoke-physics/articulatedbodyshapekind/)
