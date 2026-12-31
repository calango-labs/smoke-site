---
title: "IFrameCapture"
description: "Frame readback and screenshot capture contract."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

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
