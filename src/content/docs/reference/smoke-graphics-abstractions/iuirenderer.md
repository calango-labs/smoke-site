---
title: "IUIRenderer"
description: "2D and world-space 3D MSDF UI and overlay submission contract."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

2D and world-space 3D MSDF UI and overlay submission contract.

```csharp
public interface IUIRenderer
```

## Methods

### SetWorldSpaceUISurfaces(ReadOnlySpan&lt;WorldSpaceUISurface>)

```csharp
void SetWorldSpaceUISurfaces(ReadOnlySpan<WorldSpaceUISurface> surfaces)
```

Submits world-space 3D UI surfaces rendered into the HDR scene pass. Pass an empty span to clear.

Signatures without a description:

```csharp
void SetOverlayRectangles(ReadOnlyMemory<ViewportOverlayRectangle> rectangles)
void SetUIFontAtlases(MsdfFontAtlasSet atlases)
void SetUIImage(RgbaTextureImage? image)
void SetUISpriteAtlas(RgbaTextureImage? image)
void SetUIDrawList(UIDrawList? drawList)
```

## Related types

[`MsdfFontAtlasSet`](/reference/smoke-graphics-abstractions/msdffontatlasset/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/), [`ViewportOverlayRectangle`](/reference/smoke-graphics-abstractions/viewportoverlayrectangle/), [`WorldSpaceUISurface`](/reference/smoke-graphics-abstractions/worldspaceuisurface/)
