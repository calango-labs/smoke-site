---
title: "WorldSpaceUISurface"
description: "Portable description of a 3D diegetic UI quad in world space backed by a UIDrawList."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/WorldSpaceUI.cs)

Portable description of a 3D diegetic UI quad in world space backed by a [`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/). Local +X runs left-to-right across the surface, local +Y runs bottom-to-top, and local +Z is the front face normal. UI pixel coordinates have top-left origin `(0, 0)` and bottom-right `(PixelWidth, PixelHeight)`.

```csharp
public readonly struct WorldSpaceUISurface : IEquatable<WorldSpaceUISurface>
```

## Constructors

```csharp
public WorldSpaceUISurface(Vector3 position, Quaternion orientation, float widthMeters, float heightMeters, float pixelWidth, float pixelHeight, UIDrawList? drawList, bool depthTestEnabled = true, WorldSpaceUIBillboardMode billboardMode = WorldSpaceUIBillboardMode.None, bool doubleSided = true, float emissiveIntensity = 1)
```

## Properties

### HasContent

```csharp
public bool HasContent { get; }
```

True when this surface has a non-empty draw list with at least one panel or glyph.

Signatures without a description:

```csharp
public Vector3 Position { get; }
public Quaternion Orientation { get; }
public float WidthMeters { get; }
public float HeightMeters { get; }
public float PixelWidth { get; }
public float PixelHeight { get; }
public UIDrawList? DrawList { get; }
public bool DepthTestEnabled { get; }
public WorldSpaceUIBillboardMode BillboardMode { get; }
public bool DoubleSided { get; }
public float EmissiveIntensity { get; }
```

## Methods

### ComputeBasis(out Vector3, out Vector3, out Vector3)

```csharp
public void ComputeBasis(out Vector3 right, out Vector3 up, out Vector3 normal)
```

Computes the orthonormal world-space (Right, Up, Normal) basis for this surface using its explicit orientation.

### ComputeBasis(Vector3, Vector3, out Vector3, out Vector3, out Vector3)

```csharp
public void ComputeBasis(Vector3 cameraEye, Vector3 cameraUp, out Vector3 right, out Vector3 up, out Vector3 normal)
```

Computes the orthonormal world-space (Right, Up, Normal) basis for this surface, applying [`WorldSpaceUISurface.BillboardMode`](/reference/smoke-graphics-abstractions/worldspaceuisurface/) relative to `cameraEye` and `cameraUp`.

### ComputeBasis(in Camera3D, out Vector3, out Vector3, out Vector3)

```csharp
public void ComputeBasis(in Camera3D camera, out Vector3 right, out Vector3 up, out Vector3 normal)
```

Computes the surface basis relative to `camera`.

### CreatePixelToWorldMatrix()

```csharp
public Matrix4x4 CreatePixelToWorldMatrix()
```

Builds a row-vector matrix mapping surface pixel coordinates `(px, py, 0, 1)` in `[0, PixelWidth] x [0, PixelHeight]` (top-left origin) into world space.

### CreatePixelToWorldMatrix(Vector3, Vector3)

```csharp
public Matrix4x4 CreatePixelToWorldMatrix(Vector3 cameraEye, Vector3 cameraUp)
```

Builds a row-vector matrix mapping surface pixel coordinates into world space, resolving [`WorldSpaceUISurface.BillboardMode`](/reference/smoke-graphics-abstractions/worldspaceuisurface/) against `cameraEye` and `cameraUp`.

### CreatePixelToWorldMatrix(in Camera3D)

```csharp
public Matrix4x4 CreatePixelToWorldMatrix(in Camera3D camera)
```

Builds the pixel-to-world matrix resolved against `camera`.

### PixelToWorld(Vector2)

```csharp
public Vector3 PixelToWorld(Vector2 pixelPosition)
```

Maps a surface pixel coordinate to its 3D world-space position.

### PixelToWorld(Vector2, Vector3, Vector3)

```csharp
public Vector3 PixelToWorld(Vector2 pixelPosition, Vector3 cameraEye, Vector3 cameraUp)
```

Maps a surface pixel coordinate to its 3D world-space position using the camera for billboarding.

### PixelToWorld(Vector2, in Camera3D)

```csharp
public Vector3 PixelToWorld(Vector2 pixelPosition, in Camera3D camera)
```

Maps a surface pixel coordinate to its 3D world-space position using `camera`.

### UvToWorld(Vector2)

```csharp
public Vector3 UvToWorld(Vector2 uv)
```

Maps a normalized surface UV in `[0, 1]^2` (top-left origin) to its 3D world-space position.

### UvToWorld(Vector2, Vector3, Vector3)

```csharp
public Vector3 UvToWorld(Vector2 uv, Vector3 cameraEye, Vector3 cameraUp)
```

Maps a normalized surface UV in `[0, 1]^2` (top-left origin) to world space using the camera for billboarding.

### UvToWorld(Vector2, in Camera3D)

```csharp
public Vector3 UvToWorld(Vector2 uv, in Camera3D camera)
```

Maps a normalized surface UV in `[0, 1]^2` (top-left origin) to world space using `camera`.

### TryRaycast(Ray3, out WorldSpaceUIHit, bool)

```csharp
public bool TryRaycast(Ray3 ray, out WorldSpaceUIHit hit, bool includeBackFace = false)
```

Intersects a 3D ray with this surface using its explicit orientation and returns the UV and UI pixel coordinates.

### TryRaycast(Ray3, Vector3, Vector3, out WorldSpaceUIHit, bool)

```csharp
public bool TryRaycast(Ray3 ray, Vector3 cameraEye, Vector3 cameraUp, out WorldSpaceUIHit hit, bool includeBackFace = false)
```

Intersects a 3D ray with this surface, resolving [`WorldSpaceUISurface.BillboardMode`](/reference/smoke-graphics-abstractions/worldspaceuisurface/) against `cameraEye` and `cameraUp`.

### TryRaycast(Ray3, in Camera3D, out WorldSpaceUIHit, bool)

```csharp
public bool TryRaycast(Ray3 ray, in Camera3D camera, out WorldSpaceUIHit hit, bool includeBackFace = false)
```

Intersects a 3D ray with this surface, resolving [`WorldSpaceUISurface.BillboardMode`](/reference/smoke-graphics-abstractions/worldspaceuisurface/) against `camera`.

### TryProjectWorldPoint(Vector3, Vector3, Vector3, out Vector2, out Vector2, out float)

```csharp
public bool TryProjectWorldPoint(Vector3 worldPoint, Vector3 cameraEye, Vector3 cameraUp, out Vector2 uv, out Vector2 pixelPosition, out float signedDistance)
```

Projects an arbitrary 3D world point orthogonally onto the surface plane, returning surface UV, UI pixel coordinates, and signed perpendicular distance along the front normal. Returns true when inside the quad bounds.

### CreateScreenRay(in Camera3D, float, Vector2)

```csharp
public static Ray3 CreateScreenRay(in Camera3D camera, float aspect, Vector2 normalizedScreenUv)
```

Constructs a world-space 3D picking ray from a normalized viewport coordinate `(0, 0)` top-left to `(1, 1)` bottom-right matching [`Camera3D.CreateVulkanViewProjection`](/reference/smoke-mathematics/camera3d/).

## Operators

```csharp
public static bool operator !=(WorldSpaceUISurface left, WorldSpaceUISurface right)
public static bool operator ==(WorldSpaceUISurface left, WorldSpaceUISurface right)
```

## Related types

[`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/), [`WorldSpaceUIBillboardMode`](/reference/smoke-graphics-abstractions/worldspaceuibillboardmode/), [`WorldSpaceUIHit`](/reference/smoke-graphics-abstractions/worldspaceuihit/), [`Camera3D`](/reference/smoke-mathematics/camera3d/), [`Ray3`](/reference/smoke-mathematics/ray3/)
