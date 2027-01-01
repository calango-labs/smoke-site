---
title: "VisualPngCodec"
description: "Portable, BCL-only PNG codec reusing PngImageWriter and PngImageDecoder with strict structural, CRC-32, IEND, and trailing-byte validation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualImageBuffer.cs)

Portable, BCL-only PNG codec reusing [`PngImageWriter`](/reference/smoke-graphics-abstractions/pngimagewriter/) and [`PngImageDecoder`](/reference/smoke-assets/pngimagedecoder/) with strict structural, CRC-32, IEND, and trailing-byte validation.

```csharp
public static class VisualPngCodec
```

## Methods

```csharp
public static VisualImageBuffer Decode(ReadOnlySpan<byte> pngBytes, string name = "PNG", TextureColorSpace colorSpace = TextureColorSpace.Srgb)
public static VisualImageBuffer LoadFromFile(string filePath, TextureColorSpace colorSpace = TextureColorSpace.Srgb)
public static byte[] Encode(VisualImageBuffer image)
public static void SaveToFileAtomic(string filePath, VisualImageBuffer image)
```

## Related types

[`TextureColorSpace`](/reference/smoke-graphics-abstractions/texturecolorspace/), [`VisualImageBuffer`](/reference/smoke-inspection-visual/visualimagebuffer/)
