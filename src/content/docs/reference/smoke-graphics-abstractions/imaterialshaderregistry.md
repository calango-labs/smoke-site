---
title: "IMaterialShaderRegistry"
description: "Registers game-supplied material shaders for use via MeshMaterial.CustomShader."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MaterialShaders.cs)

Registers game-supplied material shaders for use via [`MeshMaterial.CustomShader`](/reference/smoke-graphics-abstractions/meshmaterial/).

```csharp
public interface IMaterialShaderRegistry
```

## Methods

### RegisterLakeWaterShader()

```csharp
MaterialShaderHandle RegisterLakeWaterShader()
```

Registers the renderer's own lake surface, tuned by [`LakeWater`](/reference/smoke-graphics-abstractions/lakewater/). Release it with [`IMaterialShaderRegistry.UnregisterMaterialShader`](/reference/smoke-graphics-abstractions/imaterialshaderregistry/). Invalid when the renderer was built without it.

Signatures without a description:

```csharp
MaterialShaderHandle RegisterMaterialShader(in MaterialShaderDescription description)
bool UnregisterMaterialShader(MaterialShaderHandle handle)
```

## Related types

[`MaterialShaderDescription`](/reference/smoke-graphics-abstractions/materialshaderdescription/), [`MaterialShaderHandle`](/reference/smoke-graphics-abstractions/materialshaderhandle/)
