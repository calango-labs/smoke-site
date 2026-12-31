---
title: "WorldSpaceUIQuad"
description: "Headless, allocation-free per-frame controller for a 3D diegetic UI quad in world space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/WorldSpaceUIQuad.cs)

Headless, allocation-free per-frame controller for a 3D diegetic UI quad in world space. Owns or wraps a [`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/) and bridges [`UICanvas`](/reference/smoke-ui/uicanvas/) / [`UIScreen`](/reference/smoke-ui/uiscreen/) drawing and 3D raycast hit testing with [`WorldSpaceUISurface`](/reference/smoke-graphics-abstractions/worldspaceuisurface/) submission.

```csharp
public sealed class WorldSpaceUIQuad
```

## Constructors

```csharp
public WorldSpaceUIQuad(Vector3 position, Quaternion orientation, float widthMeters, float heightMeters, float pixelWidth, float pixelHeight, UIDrawList? drawList = null, int maxGlyphs = 1024, int maxPanels = 128, int scratchCapacity = 128, bool depthTestEnabled = true, WorldSpaceUIBillboardMode billboardMode = WorldSpaceUIBillboardMode.None, bool doubleSided = true, float emissiveIntensity = 1)
```

## Properties

### SurfaceRect

```csharp
public UIRect SurfaceRect { get; }
```

Logical pixel bounds of this surface from `(0, 0)` to `(PixelWidth, PixelHeight)`.

Signatures without a description:

```csharp
public UIDrawList DrawList { get; }
public Vector3 Position { get; set; }
public Quaternion Orientation { get; set; }
public float WidthMeters { get; set; }
public float HeightMeters { get; set; }
public float PixelWidth { get; set; }
public float PixelHeight { get; set; }
public bool DepthTestEnabled { get; set; }
public WorldSpaceUIBillboardMode BillboardMode { get; set; }
public bool DoubleSided { get; set; }
public float EmissiveIntensity { get; set; }
```

## Methods

### BeginCanvas(MsdfFontAtlasSet, UITheme?)

```csharp
public UICanvas BeginCanvas(MsdfFontAtlasSet fonts, UITheme? theme = null)
```

Clears [`WorldSpaceUIQuad.DrawList`](/reference/smoke-ui/worldspaceuiquad/) and returns a [`UICanvas`](/reference/smoke-ui/uicanvas/) targeting this 3D surface.

### DrawScreen(UIScreen, MsdfFontAtlasSet, UITheme?)

```csharp
public void DrawScreen(UIScreen screen, MsdfFontAtlasSet fonts, UITheme? theme = null)
```

Lays out and draws a retained [`UIScreen`](/reference/smoke-ui/uiscreen/) into this surface's pixel bounds.

### ToSurface()

```csharp
public WorldSpaceUISurface ToSurface()
```

Creates an immutable [`WorldSpaceUISurface`](/reference/smoke-graphics-abstractions/worldspaceuisurface/) snapshot for renderer submission.

### TryScreenRay(in Camera3D, float, Vector2, out WorldSpaceUIHit, bool)

```csharp
public bool TryScreenRay(in Camera3D camera, float aspect, Vector2 normalizedScreenUv, out WorldSpaceUIHit hit, bool includeBackFace = false)
```

Casts a picking ray from normalized screen coordinates `(0, 0)` top-left to `(1, 1)` bottom-right through `camera` and tests intersection against this world-space UI quad.

Signatures without a description:

```csharp
public bool TryRaycast(Ray3 ray, out WorldSpaceUIHit hit, bool includeBackFace = false)
public bool TryRaycast(Ray3 ray, Vector3 cameraEye, Vector3 cameraUp, out WorldSpaceUIHit hit, bool includeBackFace = false)
public bool TryRaycast(Ray3 ray, in Camera3D camera, out WorldSpaceUIHit hit, bool includeBackFace = false)
```

## Related types

[`MsdfFontAtlasSet`](/reference/smoke-graphics-abstractions/msdffontatlasset/), [`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/), [`WorldSpaceUIBillboardMode`](/reference/smoke-graphics-abstractions/worldspaceuibillboardmode/), [`WorldSpaceUIHit`](/reference/smoke-graphics-abstractions/worldspaceuihit/), [`WorldSpaceUISurface`](/reference/smoke-graphics-abstractions/worldspaceuisurface/), [`Camera3D`](/reference/smoke-mathematics/camera3d/), [`Ray3`](/reference/smoke-mathematics/ray3/), [`UICanvas`](/reference/smoke-ui/uicanvas/), [`UIRect`](/reference/smoke-ui/uirect/), [`UIScreen`](/reference/smoke-ui/uiscreen/), [`UITheme`](/reference/smoke-ui/uitheme/)
