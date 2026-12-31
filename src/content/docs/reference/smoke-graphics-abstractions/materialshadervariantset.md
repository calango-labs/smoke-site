---
title: "MaterialShaderVariantSet"
description: "Maps resolved feature masks from a ShaderFeatureSet to registered MaterialShaderHandles, providing zero-allocation variant resolution with base-handle fallback."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MaterialShaderVariants.cs)

Maps resolved feature masks from a [`ShaderFeatureSet`](/reference/smoke-graphics-abstractions/shaderfeatureset/) to registered [`MaterialShaderHandle`](/reference/smoke-graphics-abstractions/materialshaderhandle/)s, providing zero-allocation variant resolution with base-handle fallback.

```csharp
public sealed class MaterialShaderVariantSet
```

## Constructors

```csharp
public MaterialShaderVariantSet(ShaderFeatureSet features, MaterialShaderHandle baseHandle)
```

## Properties

```csharp
public ShaderFeatureSet Features { get; }
public MaterialShaderHandle BaseHandle { get; }
public int RegisteredCount { get; }
```

## Methods

### Resolve(ulong)

```csharp
public MaterialShaderHandle Resolve(ulong requestedMask)
```

Resolves the shader handle for `requestedMask` without allocating.

### TryResolve(ulong, out MaterialShaderHandle)

```csharp
public bool TryResolve(ulong requestedMask, out MaterialShaderHandle handle)
```

Attempts to resolve an exact registered variant handle for `requestedMask`.

Signatures without a description:

```csharp
public void Register(ulong featureMask, MaterialShaderHandle handle)
```

## Related types

[`MaterialShaderHandle`](/reference/smoke-graphics-abstractions/materialshaderhandle/), [`ShaderFeatureSet`](/reference/smoke-graphics-abstractions/shaderfeatureset/)
