---
title: "PlanarSurfaceDescriptor"
description: "Planar surface descriptor used to detect coplanar z-fighting suspects."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SpatialValidation.Extended.cs)

Planar surface descriptor used to detect coplanar z-fighting suspects.

```csharp
public readonly struct PlanarSurfaceDescriptor : IEquatable<PlanarSurfaceDescriptor>
```

## Constructors

### PlanarSurfaceDescriptor(string, Vector3, Vector3, Vector3, Vector2)

```csharp
public PlanarSurfaceDescriptor(string EntityId, Vector3 Center, Vector3 Normal, Vector3 Tangent, Vector2 HalfExtents)
```

Planar surface descriptor used to detect coplanar z-fighting suspects.

## Properties

```csharp
public string EntityId { get; init; }
public Vector3 Center { get; init; }
public Vector3 Normal { get; init; }
public Vector3 Tangent { get; init; }
public Vector2 HalfExtents { get; init; }
```

## Operators

```csharp
public static bool operator !=(PlanarSurfaceDescriptor left, PlanarSurfaceDescriptor right)
public static bool operator ==(PlanarSurfaceDescriptor left, PlanarSurfaceDescriptor right)
```
