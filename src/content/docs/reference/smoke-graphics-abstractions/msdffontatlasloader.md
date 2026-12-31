---
title: "MsdfFontAtlasLoader"
description: "Native AOT-safe (zero-reflection) MSDF font metrics and atlas loader supporting binary (.msdf.bin), source-generated JSON (msdf-atlas-gen format), and procedural embedded SDF fallbacks."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MsdfFontAtlasLoader.cs)

Native AOT-safe (zero-reflection) MSDF font metrics and atlas loader supporting binary (.msdf.bin), source-generated JSON (`msdf-atlas-gen` format), and procedural embedded SDF fallbacks.

```csharp
public static class MsdfFontAtlasLoader
```

## Fields

```csharp
public const uint BinaryMagic = 1178882893
public const ushort BinaryVersion = 1
public const int FallbackAtlasSize = 512
public const int FallbackGridCells = 16
public const float FallbackPixelRange = 4
```

## Methods

```csharp
public static string GetFontSlug(FontRole role)
public static MsdfFontAtlas CreateMonospaceFallback(FontRole role = FontRole.FieldReportBody)
public static MsdfFontAtlasSet CreateMonospaceFallbackSet()
public static MsdfFontAtlasSet LoadFontSet(string? fontsDirectory, Func<ReadOnlySpan<byte>, RgbaTextureImage>? pngDecoder = null, JsonTypeInfo<MsdfAtlasJsonDocument>? jsonTypeInfo = null)
public static MsdfFontAtlas LoadRoleAtlas(FontRole role, string? fontsDirectory, Func<ReadOnlySpan<byte>, RgbaTextureImage>? pngDecoder = null, JsonTypeInfo<MsdfAtlasJsonDocument>? jsonTypeInfo = null)
public static MsdfFontMetricsTable ParseJsonMetrics(string json, JsonTypeInfo<MsdfAtlasJsonDocument>? jsonTypeInfo = null)
public static MsdfFontMetricsTable ParseJsonMetrics(ReadOnlySpan<byte> utf8Json, JsonTypeInfo<MsdfAtlasJsonDocument>? jsonTypeInfo = null)
public static void WriteBinaryMetrics(MsdfFontMetricsTable metrics, int atlasWidth, int atlasHeight, Stream destination)
public static MsdfFontMetricsTable ParseBinaryMetrics(ReadOnlySpan<byte> data)
```

## Related types

[`FontRole`](/reference/smoke-graphics-abstractions/fontrole/), [`MsdfAtlasJsonDocument`](/reference/smoke-graphics-abstractions/msdfatlasjsondocument/), [`MsdfFontAtlas`](/reference/smoke-graphics-abstractions/msdffontatlas/), [`MsdfFontAtlasSet`](/reference/smoke-graphics-abstractions/msdffontatlasset/), [`MsdfFontMetricsTable`](/reference/smoke-graphics-abstractions/msdffontmetricstable/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/)
