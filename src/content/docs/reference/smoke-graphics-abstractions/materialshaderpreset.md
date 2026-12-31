---
title: "MaterialShaderPreset"
description: "Shader evaluation preset selecting surface response in the PBR viewport fragment shader."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MeshData.cs)

Shader evaluation preset selecting surface response in the PBR viewport fragment shader.

```csharp
public enum MaterialShaderPreset : byte
```

## Values

- `StandardPbr = 0`
- `FoliageWind = 1`
- `TerrainSplat = 2`
- `Water = 3`: Water surface with animated normals and optical depth in metres in the first UV component.
- `UnlitEmissive = 4`
- `RainScattering = 5`: Precipitation billboards scatter local light independently of their camera-facing surface normal.
