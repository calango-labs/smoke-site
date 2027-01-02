---
title: "NavMeshWorld"
description: "Baked 3D navigation mesh supporting solo static worlds and tiled worlds with runtime dynamic obstacles."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/NavMeshWorld.Polygons.cs)

Baked 3D navigation mesh supporting solo static worlds and tiled worlds with runtime dynamic obstacles. Encapsulates DotRecast types behind Smoke's portable `Numerics` contracts.

```csharp
public sealed class NavMeshWorld
```

## Fields

```csharp
public const string CookedExtension = ".smnav"
public const uint CookedVersion = 2
```

## Properties

### IsEmpty

```csharp
public bool IsEmpty { get; }
```

True when this world contains no walkable polygons.

### SupportsDynamicObstacles

```csharp
public bool SupportsDynamicObstacles { get; }
```

True when built via [`NavMeshWorld.BuildTiled`](/reference/smoke-navigation/navmeshworld/) and runtime obstacle cuts are enabled.

### StructureVersion

```csharp
public int StructureVersion { get; }
```

Counts tile builds and unloads; callers that sized a query workspace re-prewarm when it changes.

### PendingTileBuilds

```csharp
public int PendingTileBuilds { get; }
```

Tiles queued by [`NavMeshWorld.AddTiles`](/reference/smoke-navigation/navmeshworld/) that [`NavMeshWorld.PumpTileBuilds`](/reference/smoke-navigation/navmeshworld/) has not built yet.

### BuiltTileCount

```csharp
public int BuiltTileCount { get; }
```

Navigation tiles currently built and queryable.

## Methods

### BuildSolo(NavMeshGeometryBuilder, in NavMeshBuildSettings)

```csharp
public static NavMeshWorld BuildSolo(NavMeshGeometryBuilder geometry, in NavMeshBuildSettings settings)
```

Builds a single-tile static 3D NavMesh from the supplied triangle soup.

### BuildTiled(NavMeshGeometryBuilder, in NavMeshBuildSettings, int)

```csharp
public static NavMeshWorld BuildTiled(NavMeshGeometryBuilder geometry, in NavMeshBuildSettings settings, int maxObstacles = 64)
```

Builds a tiled 3D NavMesh backed by `TileCache.DtTileCache` for dynamic obstacles.

### SaveTiled(Stream)

```csharp
public void SaveTiled(Stream destination)
```

Serializes a tiled NavMesh ([`NavMeshWorld.SupportsDynamicObstacles`](/reference/smoke-navigation/navmeshworld/)) into a Zstandard-compressed `.smnav` binary stream so offline-cooked tiles can be loaded at runtime without Recast rasterization.

### SaveTiledToBytes()

```csharp
public byte[] SaveTiledToBytes()
```

Serializes this tiled NavMesh to a Zstandard-compressed `.smnav` byte array.

### LoadTiled(ReadOnlySpan&lt;byte>)

```csharp
public static NavMeshWorld LoadTiled(ReadOnlySpan<byte> bytes)
```

Loads a Zstandard-compressed `.smnav` tiled NavMesh from a byte span.

### LoadTiled(Stream)

```csharp
public static NavMeshWorld LoadTiled(Stream source)
```

Loads a Zstandard-compressed `.smnav` tiled NavMesh from a stream.

### AddCylinderObstacle(Vector3, float, float)

```csharp
public NavMeshObstacleId AddCylinderObstacle(Vector3 position, float radius, float height)
```

Registers a vertical cylinder obstacle that cuts walkable surface when updated.

### AddBoxObstacle(Vector3, Vector3, float)

```csharp
public NavMeshObstacleId AddBoxObstacle(Vector3 center, Vector3 halfExtents, float yRadians = 0)
```

Registers an oriented box obstacle (Y-yaw in radians) using half-extents.

### RemoveObstacle(NavMeshObstacleId)

```csharp
public void RemoveObstacle(NavMeshObstacleId id)
```

Schedules removal of a previously registered dynamic obstacle.

### UpdateDynamicObstacles(int)

```csharp
public bool UpdateDynamicObstacles(int maxUpdates = 8)
```

Pumps pending `TileCache.DtTileCache` obstacle builds up to `maxUpdates` dirty tiles. Returns `true` once all tiles are up to date.

### CreateQuery(int)

```csharp
public NavMeshQuery CreateQuery(int maxNodes = 2048)
```

Creates a reusable query workspace bound to this NavMesh.

### VisitPolygons(Vector3, Vector3, INavMeshPolygonVisitor)

```csharp
public void VisitPolygons(Vector3 min, Vector3 max, INavMeshPolygonVisitor visitor)
```

Visits the polygons whose bounds touch the box. Off-mesh links are left out. Call it on the thread that changes the mesh.

### TileWorldSize(in NavMeshBuildSettings)

```csharp
public static float TileWorldSize(in NavMeshBuildSettings settings)
```

World-space edge of one tile in meters (`TileSize * CellSize`).

### CreateStreaming(Vector2, in NavMeshBuildSettings, int, int)

```csharp
public static NavMeshWorld CreateStreaming(Vector2 gridOriginXZ, in NavMeshBuildSettings settings, int maxResidentTiles, int maxObstacles = 64)
```

Creates an empty tiled world whose tile grid starts at `gridOriginXZ`. Tiles arrive and leave with [`NavMeshWorld.AddTiles`](/reference/smoke-navigation/navmeshworld/) / [`NavMeshWorld.RemoveTiles`](/reference/smoke-navigation/navmeshworld/); at most `maxResidentTiles` layers fit.

### BakeTiles(NavMeshGeometryBuilder, in NavMeshBuildSettings, Vector2, Vector2, Vector2)

```csharp
public static NavMeshTileSet BakeTiles(NavMeshGeometryBuilder geometry, in NavMeshBuildSettings settings, Vector2 gridOriginXZ, Vector2 regionMinXZ, Vector2 regionSizeXZ)
```

Bakes the tiles covering the square or rectangle `regionMinXZ` + `regionSizeXZ` on the grid that starts at `gridOriginXZ`. The region must sit on tile boundaries. `geometry` should reach a little past the region (at least the agent radius) so tile edges erode correctly; pure function of its inputs, safe to run on a worker thread.

### AddTiles(NavMeshTileSet)

```csharp
public NavMeshTileHandle AddTiles(NavMeshTileSet tiles)
```

Registers a baked set with the tile cache and queues its tiles for building. Call [`NavMeshWorld.PumpTileBuilds`](/reference/smoke-navigation/navmeshworld/) to make them walkable; the off-mesh links of the set apply as the tiles build.

### PumpTileBuilds(int)

```csharp
public int PumpTileBuilds(int maxTiles = 8)
```

Builds up to `maxTiles` queued tiles; returns the number still waiting.

### RemoveTiles(NavMeshTileHandle)

```csharp
public void RemoveTiles(NavMeshTileHandle handle)
```

Unloads the tiles and links of a previously added set. Safe on tiles that never finished building.

## Related types

[`INavMeshPolygonVisitor`](/reference/smoke-navigation/inavmeshpolygonvisitor/), [`NavMeshBuildSettings`](/reference/smoke-navigation/navmeshbuildsettings/), [`NavMeshGeometryBuilder`](/reference/smoke-navigation/navmeshgeometrybuilder/), [`NavMeshObstacleId`](/reference/smoke-navigation/navmeshobstacleid/), [`NavMeshQuery`](/reference/smoke-navigation/navmeshquery/), [`NavMeshTileHandle`](/reference/smoke-navigation/navmeshtilehandle/), [`NavMeshTileSet`](/reference/smoke-navigation/navmeshtileset/)
