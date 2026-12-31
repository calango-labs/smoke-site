---
title: "CookedSharedAssetEntry"
description: "Metadata for a deduplicated shared cooked model asset referenced by one or more regions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/World/CookedWorldDocuments.cs)

Metadata for a deduplicated shared cooked model asset referenced by one or more regions.

```csharp
public sealed record CookedSharedAssetEntry : IEquatable<CookedSharedAssetEntry>
```

## Constructors

### CookedSharedAssetEntry(string, string, string, int, int, int, int, int, long, long, long)

```csharp
public CookedSharedAssetEntry(string AssetHash, string AssetRelativePath, string MeshName, int VertexCount, int TriangleCount, int PrimitiveCount, int MaterialCount, int TextureCount, long CompressedBytes, long EstimatedCpuBytes, long EstimatedGpuBytes)
```

Metadata for a deduplicated shared cooked model asset referenced by one or more regions.

## Properties

```csharp
public string AssetHash { get; init; }
public string AssetRelativePath { get; init; }
public string MeshName { get; init; }
public int VertexCount { get; init; }
public int TriangleCount { get; init; }
public int PrimitiveCount { get; init; }
public int MaterialCount { get; init; }
public int TextureCount { get; init; }
public long CompressedBytes { get; init; }
public long EstimatedCpuBytes { get; init; }
public long EstimatedGpuBytes { get; init; }
```

## Operators

```csharp
public static bool operator !=(CookedSharedAssetEntry? left, CookedSharedAssetEntry? right)
public static bool operator ==(CookedSharedAssetEntry? left, CookedSharedAssetEntry? right)
```
