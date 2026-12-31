---
title: "MaterialShaderDescription"
description: "Pre-compiled SPIR-V bytecode and pipeline flags for a custom material shader sharing the engine's scene layout."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MaterialShaders.cs)

Pre-compiled SPIR-V bytecode and pipeline flags for a custom material shader sharing the engine's scene layout.

```csharp
public readonly struct MaterialShaderDescription : IEquatable<MaterialShaderDescription>
```

## Constructors

```csharp
public MaterialShaderDescription()
```

## Fields

```csharp
public const uint SpirvMagic = 119734787
public const int MinSpirvByteLength = 20
```

## Properties

### FragmentSpirv

```csharp
public ReadOnlyMemory<byte> FragmentSpirv { get; init; }
```

Required SPIR-V fragment shader module targeting the engine's surface contract.

### VertexSpirv

```csharp
public ReadOnlyMemory<byte> VertexSpirv { get; init; }
```

Optional SPIR-V vertex shader module. Leave empty to reuse the engine's static, instanced, and skinned vertex shaders.

### ReadsOpaqueScene

```csharp
public bool ReadsOpaqueScene { get; init; }
```

When true, the renderer captures opaque color and depth before the translucent pass for refraction or absorption.

### ModifiesVertexPosition

```csharp
public bool ModifiesVertexPosition { get; init; }
```

When true, materials using this shader skip the default depth pre-pass and write depth in the color pass so vertex-displaced geometry does not Z-fight against an undisplaced pre-pass.

Signatures without a description:

```csharp
public string Name { get; init; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(MaterialShaderDescription left, MaterialShaderDescription right)
public static bool operator ==(MaterialShaderDescription left, MaterialShaderDescription right)
```
