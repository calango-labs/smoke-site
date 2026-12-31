---
title: "OctahedralNormal"
description: "Signed 8-bit octahedral normal projection/reconstruction helpers mapping unit 3D normals onto 2 bytes (VK_FORMAT_R8G8_SNORM)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/CompressedMeshVertex.cs)

Signed 8-bit octahedral normal projection/reconstruction helpers mapping unit 3D normals onto 2 bytes (`VK_FORMAT_R8G8_SNORM`).

```csharp
public static class OctahedralNormal
```

## Methods

```csharp
public static (sbyte X, sbyte Y) Encode(Vector3 normal)
public static Vector3 Decode(sbyte x, sbyte y)
```
