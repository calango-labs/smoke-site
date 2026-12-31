---
title: "WorldRegionStreamerOptions"
description: "Public class in Smoke.World."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WorldRegionStreamer.cs)

```csharp
public sealed record WorldRegionStreamerOptions : IEquatable<WorldRegionStreamerOptions>
```

## Constructors

```csharp
public WorldRegionStreamerOptions()
```

## Properties

### EnforceStrictThreadAffinity

```csharp
public bool EnforceStrictThreadAffinity { get; init; }
```

When true, throws if Update or queries are invoked from a different OS thread than the constructor.

### PriorityEvaluator

```csharp
public Func<WorldRegionDescriptor, Vector3, float>? PriorityEvaluator { get; init; }
```

Optional consumer priority function (lower loads first). Ties break deterministically by RegionId.

Signatures without a description:

```csharp
public int MaxResidentRegions { get; init; }
public int MaxConcurrentLoads { get; init; }
public int MaxPublishPerUpdate { get; init; }
public long MemoryBudgetBytes { get; init; }
public float EnterRadiusMeters { get; init; }
public float ExitRadiusMeters { get; init; }
public int MaxRetries { get; init; }
public int RetryCooldownUpdates { get; init; }
```

## Operators

```csharp
public static bool operator !=(WorldRegionStreamerOptions? left, WorldRegionStreamerOptions? right)
public static bool operator ==(WorldRegionStreamerOptions? left, WorldRegionStreamerOptions? right)
```

## Related types

[`WorldRegionDescriptor`](/reference/smoke-world/worldregiondescriptor/)
