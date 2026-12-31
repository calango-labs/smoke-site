---
title: "CookedWorldRegion"
description: "Versioned runtime payload for one prepared region (.smregion.json)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/World/CookedWorldDocuments.cs)

Versioned runtime payload for one prepared region (`.smregion.json`).

```csharp
public sealed record CookedWorldRegion : IEquatable<CookedWorldRegion>
```

## Constructors

### CookedWorldRegion(int, string, string, SceneVector, SceneVector, CookedRegionEntity\[\])

```csharp
public CookedWorldRegion(int Version, string RegionId, string RegionHash, SceneVector BoundsMin, SceneVector BoundsMax, CookedRegionEntity[] Entities)
```

Versioned runtime payload for one prepared region (`.smregion.json`).

## Fields

```csharp
public const int CurrentVersion = 1
```

## Properties

```csharp
public int Version { get; init; }
public string RegionId { get; init; }
public string RegionHash { get; init; }
public SceneVector BoundsMin { get; init; }
public SceneVector BoundsMax { get; init; }
public CookedRegionEntity[] Entities { get; init; }
```

## Methods

```csharp
public static CookedWorldRegion Load(string path)
public Task SaveAsync(string path, CancellationToken cancellationToken = default)
public CookedRegionEntity? FindBySemanticId(string semanticId)
public void Validate()
```

## Operators

```csharp
public static bool operator !=(CookedWorldRegion? left, CookedWorldRegion? right)
public static bool operator ==(CookedWorldRegion? left, CookedWorldRegion? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/), [`CookedRegionEntity`](/reference/smoke-assets-world/cookedregionentity/)
