---
title: "CookedWorldRegionEntry"
description: "Index entry describing one streamable world region without loading its meshes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/World/CookedWorldDocuments.cs)

Index entry describing one streamable world region without loading its meshes.

```csharp
public sealed record CookedWorldRegionEntry : IEquatable<CookedWorldRegionEntry>
```

## Constructors

### CookedWorldRegionEntry(string, string, string, SceneVector, SceneVector, string\[\], int, int, int, long, long, long, CookedWorldMarkerSummary\[\])

```csharp
public CookedWorldRegionEntry(string RegionId, string RegionHash, string PayloadRelativePath, SceneVector BoundsMin, SceneVector BoundsMax, string[] SharedAssetHashes, int EntityCount, int MeshInstanceCount, int UniqueMeshCount, long CompressedBytes, long EstimatedCpuBytes, long EstimatedGpuBytes, CookedWorldMarkerSummary[] Portals)
```

Index entry describing one streamable world region without loading its meshes.

## Properties

```csharp
public string RegionId { get; init; }
public string RegionHash { get; init; }
public string PayloadRelativePath { get; init; }
public SceneVector BoundsMin { get; init; }
public SceneVector BoundsMax { get; init; }
public string[] SharedAssetHashes { get; init; }
public int EntityCount { get; init; }
public int MeshInstanceCount { get; init; }
public int UniqueMeshCount { get; init; }
public long CompressedBytes { get; init; }
public long EstimatedCpuBytes { get; init; }
public long EstimatedGpuBytes { get; init; }
public CookedWorldMarkerSummary[] Portals { get; init; }
```

## Operators

```csharp
public static bool operator !=(CookedWorldRegionEntry? left, CookedWorldRegionEntry? right)
public static bool operator ==(CookedWorldRegionEntry? left, CookedWorldRegionEntry? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/), [`CookedWorldMarkerSummary`](/reference/smoke-assets-world/cookedworldmarkersummary/)
