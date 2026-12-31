---
title: "Primitives"
description: "Creates reusable primitive visuals backed by shared unit meshes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/Primitives.cs)

Creates reusable primitive visuals backed by shared unit meshes.

```csharp
public static class Primitives
```

## Methods

### Cube()

```csharp
public static MeshVisual Cube()
```

A cube with sides of 1 world unit, centered on the entity position.

### Cube(float)

```csharp
public static MeshVisual Cube(float size)
```

A cube with sides of `size` world units, centered on the entity position.

### Box(Vector3)

```csharp
public static MeshVisual Box(Vector3 size)
```

A box centered on the entity position. `size` is its full width, height and depth, not half extents.

### Sphere(float)

```csharp
public static MeshVisual Sphere(float radius = 0.5)
```

A sphere of the given radius in world units, centered on the entity position.

## Related types

[`MeshVisual`](/reference/smoke-hosting/meshvisual/)
