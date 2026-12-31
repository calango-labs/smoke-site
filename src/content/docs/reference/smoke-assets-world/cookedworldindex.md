---
title: "CookedWorldIndex"
description: "Versioned runtime index for a multi-region cooked GLB world (.smworld.json)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/World/CookedWorldDocuments.cs)

Versioned runtime index for a multi-region cooked GLB world (`.smworld.json`). Consumed at runtime without any dependency on glTF importers or authoring tools.

```csharp
public sealed record CookedWorldIndex : IEquatable<CookedWorldIndex>
```

## Constructors

### CookedWorldIndex(int, string, string, string, string, CookedWorldRegionEntry\[\], CookedSharedAssetEntry\[\])

```csharp
public CookedWorldIndex(int Version, string WorldId, string WorldHash, string OptionsHash, string Generator, CookedWorldRegionEntry[] Regions, CookedSharedAssetEntry[] SharedAssets)
```

Versioned runtime index for a multi-region cooked GLB world (`.smworld.json`). Consumed at runtime without any dependency on glTF importers or authoring tools.

## Fields

```csharp
public const string FileName = "world.smworld.json"
public const int CurrentVersion = 1
```

## Properties

```csharp
public int Version { get; init; }
public string WorldId { get; init; }
public string WorldHash { get; init; }
public string OptionsHash { get; init; }
public string Generator { get; init; }
public CookedWorldRegionEntry[] Regions { get; init; }
public CookedSharedAssetEntry[] SharedAssets { get; init; }
```

## Methods

```csharp
public static CookedWorldIndex Load(string path)
public Task SaveAsync(string path, CancellationToken cancellationToken = default)
public string ResolveSafePath(string rootDirectory, string relativePath)
public CookedWorldRegionEntry? FindRegion(string regionId)
public CookedSharedAssetEntry? FindSharedAsset(string assetHash)
public void Validate()
```

## Operators

```csharp
public static bool operator !=(CookedWorldIndex? left, CookedWorldIndex? right)
public static bool operator ==(CookedWorldIndex? left, CookedWorldIndex? right)
```

## Related types

[`CookedSharedAssetEntry`](/reference/smoke-assets-world/cookedsharedassetentry/), [`CookedWorldRegionEntry`](/reference/smoke-assets-world/cookedworldregionentry/)
