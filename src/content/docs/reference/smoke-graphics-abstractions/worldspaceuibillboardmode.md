---
title: "WorldSpaceUIBillboardMode"
description: "Camera-facing alignment mode for a WorldSpaceUISurface."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/WorldSpaceUI.cs)

Camera-facing alignment mode for a [`WorldSpaceUISurface`](/reference/smoke-graphics-abstractions/worldspaceuisurface/).

```csharp
public enum WorldSpaceUIBillboardMode : byte
```

## Values

- `None = 0`: Use the surface's explicit world-space [`WorldSpaceUISurface.Orientation`](/reference/smoke-graphics-abstractions/worldspaceuisurface/).
- `Spherical = 1`: Face the camera eye completely while aligning local +Y with the camera up vector.
- `CylindricalY = 2`: Rotate around world +Y to face the camera horizontally while staying upright.
