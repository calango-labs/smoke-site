---
title: "CompressedMeshVertex"
description: "Compact 32-byte GPU vertex layout (46.7% smaller than MeshVertex): full-precision position, RGBA8 vertex color, 2-byte signed octahedral normal, and FP16 (Half) UVs and tangents."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/CompressedMeshVertex.cs)

Compact 32-byte GPU vertex layout (`46.7%` smaller than [`MeshVertex`](/reference/smoke-graphics-abstractions/meshvertex/)): full-precision position, RGBA8 vertex color, 2-byte signed octahedral normal, and FP16 (`Half`) UVs and tangents.

```csharp
public readonly struct CompressedMeshVertex
```

## Constructors

```csharp
public CompressedMeshVertex(float x, float y, float z, byte r, byte g, byte b, byte a, sbyte octNormalX, sbyte octNormalY, Half u, Half v, Half tx, Half ty, Half tz, Half tw)
```

## Fields

```csharp
public const int StrideBytes = 32
public readonly float X
public readonly float Y
public readonly float Z
public readonly byte R
public readonly byte G
public readonly byte B
public readonly byte A
public readonly sbyte OctNormalX
public readonly sbyte OctNormalY
public readonly ushort Reserved
public readonly Half U
public readonly Half V
public readonly Half TX
public readonly Half TY
public readonly Half TZ
public readonly Half TW
```

## Methods

### Pack(ReadOnlySpan&lt;MeshVertex>, Span&lt;CompressedMeshVertex>)

```csharp
public static void Pack(ReadOnlySpan<MeshVertex> source, Span<CompressedMeshVertex> destination)
```

Packs uncompressed [`MeshVertex`](/reference/smoke-graphics-abstractions/meshvertex/) inputs into 32-byte GPU vertices with zero allocations.

Signatures without a description:

```csharp
public static CompressedMeshVertex FromMeshVertex(in MeshVertex v)
```

## Related types

[`MeshVertex`](/reference/smoke-graphics-abstractions/meshvertex/)
