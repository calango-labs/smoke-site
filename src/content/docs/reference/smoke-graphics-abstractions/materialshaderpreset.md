---
title: "MaterialShaderPreset"
description: "Shader evaluation preset selecting surface response in the PBR viewport fragment shader."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshData.cs)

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
