---
title: "CompressedSkinWeights"
description: "Compact 8-byte GPU skinning influence layout (66.7% smaller than MeshSkinWeights): four 8-bit joint indices (matching SkinnedMeshData.MaximumJoints = 256) and four 8-bit UNORM weights adjusted so their quantized sum equals 255."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/CompressedMeshVertex.cs)

Compact 8-byte GPU skinning influence layout (`66.7%` smaller than [`MeshSkinWeights`](/reference/smoke-graphics-abstractions/meshskinweights/)): four 8-bit joint indices (matching [`SkinnedMeshData.MaximumJoints`](/reference/smoke-graphics-abstractions/skinnedmeshdata/) = 256) and four 8-bit UNORM weights adjusted so their quantized sum equals 255.

```csharp
public readonly struct CompressedSkinWeights
```

## Constructors

```csharp
public CompressedSkinWeights(byte joint0, byte joint1, byte joint2, byte joint3, byte weight0, byte weight1, byte weight2, byte weight3)
```

## Fields

```csharp
public const int StrideBytes = 8
public readonly byte Joint0
public readonly byte Joint1
public readonly byte Joint2
public readonly byte Joint3
public readonly byte Weight0
public readonly byte Weight1
public readonly byte Weight2
public readonly byte Weight3
```

## Methods

```csharp
public static CompressedSkinWeights From(in MeshSkinWeights w)
public static void Pack(ReadOnlySpan<MeshSkinWeights> source, Span<CompressedSkinWeights> destination)
```

## Related types

[`MeshSkinWeights`](/reference/smoke-graphics-abstractions/meshskinweights/)
