---
title: "RenderingInspectionProvider"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public static class RenderingInspectionProvider
```

## Methods

```csharp
public static RenderingResourcesInspection Unavailable(string reason)
public static RenderingResourcesInspection Capture(IViewportRenderer? renderer, int localLightCount = 0, IReadOnlyList<MaterialResourceInspection>? materials = null, IReadOnlyList<TextureResourceInspection>? textures = null)
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`MaterialResourceInspection`](/reference/smoke-inspection/materialresourceinspection/), [`RenderingResourcesInspection`](/reference/smoke-inspection/renderingresourcesinspection/), [`TextureResourceInspection`](/reference/smoke-inspection/textureresourceinspection/)
