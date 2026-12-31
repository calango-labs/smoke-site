---
title: "PngImageWriter"
description: "Native AOT-compatible, BCL-only PNG encoder writing valid non-interlaced 8-bit RGBA images using uncompressed DEFLATE / Zlib blocks and CRC-32 / Adler-32 checksums."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/PngImageWriter.cs)

Native AOT-compatible, BCL-only PNG encoder writing valid non-interlaced 8-bit RGBA images using uncompressed DEFLATE / Zlib blocks and CRC-32 / Adler-32 checksums.

```csharp
public static class PngImageWriter
```

## Methods

```csharp
public static void Write(string filePath, in RgbaTextureImage image)
public static void Write(string filePath, ReadOnlySpan<byte> rgbaPixels, int width, int height)
public static byte[] Encode(ReadOnlySpan<byte> rgbaPixels, int width, int height)
public static void Write(Stream stream, ReadOnlySpan<byte> rgbaPixels, int width, int height)
```

## Related types

[`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/)
