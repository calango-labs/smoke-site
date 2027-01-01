---
title: "CookedRegionEntity"
description: "One prepared entity inside a cooked world region."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/World/CookedWorldDocuments.cs)

One prepared entity inside a cooked world region.

```csharp
public sealed record CookedRegionEntity : IEquatable<CookedRegionEntity>
```

## Constructors

### CookedRegionEntity(string?, string, string, int?, int, SceneVector, SceneQuaternion, SceneVector, SceneVector, SceneQuaternion, SceneVector, SceneVector, SceneVector, string?, string?, string\[\], CookedColliderBox?, bool, bool, string?, string?, string?, string?, CookedExtraProperty\[\], bool, uint)

```csharp
public CookedRegionEntity(string? SemanticId, string LocalKey, string Name, int? ParentIndex, int SourceNodeIndex, SceneVector LocalPosition, SceneQuaternion LocalRotation, SceneVector LocalScale, SceneVector WorldPosition, SceneQuaternion WorldRotation, SceneVector WorldScale, SceneVector WorldBoundsMin, SceneVector WorldBoundsMax, string? AssetHash, string? MeshName, string[] MaterialNames, CookedColliderBox? Collider, bool IsWalkable, bool HasCollision, string? Role, string? Interaction, string? TargetRegion, string? TargetPortal, CookedExtraProperty[] Extras, bool HasMeshCollider = false, uint SurfaceTag = 0)
```

One prepared entity inside a cooked world region.

## Properties

```csharp
public string? SemanticId { get; init; }
public string LocalKey { get; init; }
public string Name { get; init; }
public int? ParentIndex { get; init; }
public int SourceNodeIndex { get; init; }
public SceneVector LocalPosition { get; init; }
public SceneQuaternion LocalRotation { get; init; }
public SceneVector LocalScale { get; init; }
public SceneVector WorldPosition { get; init; }
public SceneQuaternion WorldRotation { get; init; }
public SceneVector WorldScale { get; init; }
public SceneVector WorldBoundsMin { get; init; }
public SceneVector WorldBoundsMax { get; init; }
public string? AssetHash { get; init; }
public string? MeshName { get; init; }
public string[] MaterialNames { get; init; }
public CookedColliderBox? Collider { get; init; }
public bool IsWalkable { get; init; }
public bool HasCollision { get; init; }
public string? Role { get; init; }
public string? Interaction { get; init; }
public string? TargetRegion { get; init; }
public string? TargetPortal { get; init; }
public CookedExtraProperty[] Extras { get; init; }
[JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingDefault)]
public bool HasMeshCollider { get; init; }
[JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingDefault)]
public uint SurfaceTag { get; init; }
public string EffectiveId { get; }
```

## Operators

```csharp
public static bool operator !=(CookedRegionEntity? left, CookedRegionEntity? right)
public static bool operator ==(CookedRegionEntity? left, CookedRegionEntity? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/), [`CookedColliderBox`](/reference/smoke-assets-world/cookedcolliderbox/), [`CookedExtraProperty`](/reference/smoke-assets-world/cookedextraproperty/), [`SceneQuaternion`](/reference/smoke-assets-world/scenequaternion/)
