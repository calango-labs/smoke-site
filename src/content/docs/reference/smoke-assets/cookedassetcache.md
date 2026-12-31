---
title: "CookedAssetCache"
description: "Local disk cache for runtime-cooked GPU assets (BCn-compressed StaticModelAsset models and layered terrain splat texture arrays)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/CookedAssetCache.cs)

Local disk cache for runtime-cooked GPU assets (BCn-compressed [`StaticModelAsset`](/reference/smoke-assets/staticmodelasset/) models and layered terrain splat texture arrays). Avoids re-decoding PNGs and re-running CPU block compression on every boot.

```csharp
public static class CookedAssetCache
```

## Properties

```csharp
public static bool IsEnabled { get; }
```

## Methods

### LoadOrBuildStaticModel(string, string, ReadOnlySpan&lt;string?>, Func&lt;StaticModelAsset>, string?)

```csharp
public static StaticModelAsset LoadOrBuildStaticModel(string namePrefix, string tag, ReadOnlySpan<string?> sourcePaths, Func<StaticModelAsset> buildCompressed, string? cacheDirectory = null)
```

Loads a cached precompressed [`StaticModelAsset`](/reference/smoke-assets/staticmodelasset/) keyed by `sourcePaths`, or invokes `buildCompressed` on a cache miss and persists the result to disk.

### ComputeMultiFileKey(string, ReadOnlySpan&lt;string?>, ReadOnlySpan&lt;int>)

```csharp
public static string ComputeMultiFileKey(string tag, ReadOnlySpan<string?> filePaths, ReadOnlySpan<int> extraInts = default)
```

Computes a stable 16-hex-char cache key from an arbitrary list of source files and extra discriminator tokens.

### TryReadBlob(string, string, int, out byte\[\], string?)

```csharp
public static bool TryReadBlob(string name, string cacheKey, int expectedLength, out byte[] data, string? cacheDirectory = null)
```

Attempts to read a cached byte blob (Zstandard-framed) previously stored with [`CookedAssetCache.WriteBlob`](/reference/smoke-assets/cookedassetcache/).

### WriteBlob(string, string, ReadOnlySpan&lt;byte>, string?)

```csharp
public static void WriteBlob(string name, string cacheKey, ReadOnlySpan<byte> data, string? cacheDirectory = null)
```

Atomically stores a byte blob in the local disk cache (Zstandard-compressed when that helps).

### TryReadLayeredTexturePair(string, string, out RgbaTextureImage, out RgbaTextureImage, string?)

```csharp
public static bool TryReadLayeredTexturePair(string namePrefix, string cacheKey, out RgbaTextureImage first, out RgbaTextureImage second, string? cacheDirectory = null)
```

Attempts to read a pair of cached layered GPU texture arrays (e.g. terrain albedo + normal BC3 arrays).

### WriteLayeredTexturePair(string, string, in RgbaTextureImage, in RgbaTextureImage, string?)

```csharp
public static void WriteLayeredTexturePair(string namePrefix, string cacheKey, in RgbaTextureImage first, in RgbaTextureImage second, string? cacheDirectory = null)
```

Atomically writes a pair of cooked layered GPU texture arrays to the local disk cache.

## Related types

[`StaticModelAsset`](/reference/smoke-assets/staticmodelasset/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/)
