---
title: "IgnoredRenderSettings"
description: "Opt-in settings that are on but change nothing, because something they need is missing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/IgnoredRenderSettings.cs)

Opt-in settings that are on but change nothing, because something they need is missing.

```csharp
[Flags]
public enum IgnoredRenderSettings
```

## Values

- `None = 0`
- `MsaaSampleCount = 1`: The device does not support the requested sample count. [`IRenderSettings.ActiveMsaaSampleCount`](/reference/smoke-graphics-abstractions/irendersettings/) has the one in use.
- `MotionBlur = 2`: Motion blur needs HDR, post-processing, temporal anti-aliasing, an atmosphere and one MSAA sample.
- `DepthOfField = 4`: Depth of field needs post-processing and an atmosphere.
- `AutoExposure = 8`: Auto exposure needs post-processing and an atmosphere with tone mapping.
- `VolumetricClouds = 16`: Volumetric clouds need [`IVolumetricCloudRenderer.SetVolumetricCloudNoise`](/reference/smoke-graphics-abstractions/ivolumetriccloudrenderer/).
