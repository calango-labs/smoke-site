---
title: "NavMeshTileHandle"
description: "Receipt for tiles added with NavMeshWorld.AddTiles; pass it back to unload them."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/NavMeshWorld.Streaming.cs)

Receipt for tiles added with [`NavMeshWorld.AddTiles`](/reference/smoke-navigation/navmeshworld/); pass it back to unload them.

```csharp
public sealed class NavMeshTileHandle
```

## Properties

### PendingBuilds

```csharp
public int PendingBuilds { get; }
```

Tiles still waiting for [`NavMeshWorld.PumpTileBuilds`](/reference/smoke-navigation/navmeshworld/).
