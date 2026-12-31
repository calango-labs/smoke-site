---
title: "OctahedralNormal"
description: "Signed 8-bit octahedral normal projection/reconstruction helpers mapping unit 3D normals onto 2 bytes (VK_FORMAT_R8G8_SNORM)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/CompressedMeshVertex.cs)

Signed 8-bit octahedral normal projection/reconstruction helpers mapping unit 3D normals onto 2 bytes (`VK_FORMAT_R8G8_SNORM`).

```csharp
public static class OctahedralNormal
```

## Methods

```csharp
public static (sbyte X, sbyte Y) Encode(Vector3 normal)
public static Vector3 Decode(sbyte x, sbyte y)
```
