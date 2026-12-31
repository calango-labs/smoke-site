---
title: "ViewportUpscalerMode"
description: "Spatial upscaling and sharpening mode applied by the post-process composite pass."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/DynamicRenderScale.cs)

Spatial upscaling and sharpening mode applied by the post-process composite pass.

```csharp
public enum ViewportUpscalerMode
```

## Values

- `Bilinear = 0`: Hardware bilinear upsampling paired with a 4-tap neighborhood unsharp mask when scaled down.
- `ContrastAdaptiveSharpening = 1`: AMD FidelityFX Contrast Adaptive Sharpening (5-tap adaptive sharpening in HDR luma-compressed space).
- `Fsr1 = 2`: AMD FidelityFX Super Resolution 1: 12-tap EASU edge-directed Lanczos2 upsampling followed by RCAS sharpening.
