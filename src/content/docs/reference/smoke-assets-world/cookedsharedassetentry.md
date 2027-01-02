---
title: "CookedSharedAssetEntry"
description: "Metadata for a deduplicated shared cooked model asset referenced by one or more regions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/World/CookedWorldDocuments.cs)

Metadata for a deduplicated shared cooked model asset referenced by one or more regions.

```csharp
public sealed record CookedSharedAssetEntry : IEquatable<CookedSharedAssetEntry>
```

`ContentSha256` is the SHA-256 of the `.smasset` file; it is absent in indexes cooked before it existed. `TextureHashes` names the textures of the model, which the models of a world share. `CompressedBytes` excludes them.

## Constructors

### CookedSharedAssetEntry(string, string, string, int, int, int, int, int, long, long, long, string?, string\[\]?)

```csharp
public CookedSharedAssetEntry(string AssetHash, string AssetRelativePath, string MeshName, int VertexCount, int TriangleCount, int PrimitiveCount, int MaterialCount, int TextureCount, long CompressedBytes, long EstimatedCpuBytes, long EstimatedGpuBytes, string? ContentSha256 = null, string[]? TextureHashes = null)
```

Metadata for a deduplicated shared cooked model asset referenced by one or more regions.

`ContentSha256` is the SHA-256 of the `.smasset` file; it is absent in indexes cooked before it existed. `TextureHashes` names the textures of the model, which the models of a world share. `CompressedBytes` excludes them.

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
public string? ContentSha256 { get; init; }
public string[]? TextureHashes { get; init; }
```

## Methods

### GetTextureRelativePath(string)

```csharp
public static string GetTextureRelativePath(string hash)
```

Path of a texture of [`CookedSharedAssetEntry.TextureHashes`](/reference/smoke-assets-world/cookedsharedassetentry/), relative to the world directory.

## Operators

```csharp
public static bool operator !=(CookedSharedAssetEntry? left, CookedSharedAssetEntry? right)
public static bool operator ==(CookedSharedAssetEntry? left, CookedSharedAssetEntry? right)
```
