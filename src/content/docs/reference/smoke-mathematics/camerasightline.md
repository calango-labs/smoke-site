---
title: "CameraSightline"
description: "Tapered 3D view corridor from the camera eye to a character's vertical span, used to detect and hide foliage or props obstructing the camera's view of the character."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/CameraSightline.cs)

Tapered 3D view corridor from the camera eye to a character's vertical span, used to detect and hide foliage or props obstructing the camera's view of the character.

```csharp
public readonly struct CameraSightline
```

## Constructors

```csharp
public CameraSightline(Vector3 eye, Vector3 targetBottom, Vector3 targetTop, float targetRadius, float cameraClearance)
```

## Properties

```csharp
public Vector3 Eye { get; }
public Vector3 TargetBottom { get; }
public Vector3 TargetTop { get; }
public float Distance { get; }
public float TargetRadius { get; }
public float CameraClearance { get; }
```

## Methods

### TestVerticalCylinder(Vector3, float, float, float)

```csharp
public CameraOcclusionHit TestVerticalCylinder(Vector3 baseCenter, float height, float radius, float padding = 0)
```

Tests an upright cylinder against the camera-to-character sightline corridor.

### TestVerticalFrustum(Vector3, float, float, float, float)

```csharp
public CameraOcclusionHit TestVerticalFrustum(Vector3 baseCenter, float height, float bottomRadius, float topRadius, float padding = 0)
```

Tests a vertical frustum (with circular horizontal cross-sections from `bottomRadius` at `baseCenter`.Y to `topRadius` at `baseCenter`.Y + `height`) against the camera-to-character sightline corridor.

## Related types

[`CameraOcclusionHit`](/reference/smoke-mathematics/cameraocclusionhit/)
