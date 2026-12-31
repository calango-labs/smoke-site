---
title: "IFrameCapture"
description: "Frame readback and screenshot capture contract."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Frame readback and screenshot capture contract.

```csharp
public interface IFrameCapture
```

## Properties

```csharp
bool FrameReadbackSupported { get; }
bool FrameReadbackEnabled { get; set; }
```

## Methods

```csharp
FrameReadbackState GetFrameReadbackState()
void RequestFrameReadback()
bool TryReadCapturedFrame(out RgbaTextureImage image, TimeSpan timeout = default)
void SaveScreenshot(string filePath)
```

## Related types

[`FrameReadbackState`](/reference/smoke-graphics-abstractions/framereadbackstate/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/)
