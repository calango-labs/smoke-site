---
title: "CookedAssetCompression"
description: "Built-in .NET 11 Zstandard compression helpers for cooked asset, mesh, and animation payloads with zero third-party native dependencies and full Native AOT compatibility."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/CookedAssetCompression.cs)

Built-in .NET 11 Zstandard compression helpers for cooked asset, mesh, and animation payloads with zero third-party native dependencies and full Native AOT compatibility.

```csharp
public static class CookedAssetCompression
```

## Methods

```csharp
public static byte[] Compress(ReadOnlySpan<byte> source, int quality = 6)
public static byte[] Decompress(ReadOnlySpan<byte> compressed)
public static bool TryCompress(ReadOnlySpan<byte> source, Span<byte> destination, out int bytesWritten)
public static bool TryDecompress(ReadOnlySpan<byte> compressed, Span<byte> destination, out int bytesWritten)
```
