---
title: "GridNavMeshStreamer"
description: "Streams tiles on a zero-origin grid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/GridNavMeshStreamer.cs)

Streams tiles on a zero-origin grid. The owner thread captures geometry inputs and commits tiles.

```csharp
public abstract class GridNavMeshStreamer : IDisposable
```

## Constructors

```csharp
protected GridNavMeshStreamer(NavMeshWorld world, in NavMeshBuildSettings settings, int width, int height, float chunkSize, string? cacheDirectory, int maxConcurrentBakes, int maxResidentChunks = 2147483647, int maxCacheEntryBytes = 2147483647)
```

## Properties

### ChunksBuiltThisUpdate

```csharp
public IReadOnlyList<GridChunkCoord> ChunksBuiltThisUpdate { get; }
```

Chunks whose tiles all finished building during the last [`GridNavMeshStreamer.Update`](/reference/smoke-ai/gridnavmeshstreamer/).

### IsBusy

```csharp
public bool IsBusy { get; }
```

True while any chunk is baking, waiting for its colliders, or has tiles left to build.

### CacheHits

```csharp
public int CacheHits { get; }
```

Chunks that were served from the disk cache instead of baking (diagnostics and tests).

Signatures without a description:

```csharp
public int ResidentChunkCount { get; }
public int CacheReadFailures { get; }
public int CacheWriteFailures { get; }
public int BakeFailures { get; }
public int BakedChunks { get; }
```

## Methods

### Priority(GridChunkCoord, GridChunkCoord)

```csharp
protected virtual int Priority(GridChunkCoord coord, GridChunkCoord center)
```

Lower priorities load first. Ties are resolved by row and column.

### Update(GridChunkCoord, int, int)

```csharp
public void Update(GridChunkCoord center, int radiusChunks, int tileBudget = 24)
```

Keeps the chunks within `radiusChunks` of `center` loaded: starts bakes for settled chunks (nearest first), adds finished ones, unloads the rest, and builds up to `tileBudget` tiles.

### LoadBlocking(GridChunkCoord, int)

```csharp
public void LoadBlocking(GridChunkCoord center, int radiusChunks)
```

Builds settled targets within the residency limit for startup and teleports.

### CaptureGeometry(GridChunkCoord)

```csharp
protected abstract Func<NavMeshGeometryBuilder> CaptureGeometry(GridChunkCoord coord)
```

Capture on the owner thread. The returned worker must only access immutable or private inputs.

Signatures without a description:

```csharp
public bool IsChunkBuilt(GridChunkCoord coord)
public void Dispose()
protected abstract bool IsNeighbourhoodSettled(GridChunkCoord coord)
```

## Related types

[`NavMeshBuildSettings`](/reference/smoke-navigation/navmeshbuildsettings/), [`NavMeshGeometryBuilder`](/reference/smoke-navigation/navmeshgeometrybuilder/), [`NavMeshWorld`](/reference/smoke-navigation/navmeshworld/), [`GridChunkCoord`](/reference/smoke-world/gridchunkcoord/)
