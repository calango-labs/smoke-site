---
title: "ChunkPrefetchTracker"
description: "Projects consecutive simulation samples for speculative asset ordering only."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/ChunkPrefetchTracker.cs)

Projects consecutive simulation samples for speculative asset ordering only.

```csharp
public struct ChunkPrefetchTracker
```

## Methods

### Observe(Vector3, float, float, float, int, int)

```csharp
public GridChunkCoord Observe(Vector3 position, float elapsedSeconds, float horizonSeconds, float chunkSizeMeters, int width, int height)
```

Limit the prediction to one chunk per axis. Discontinuous samples start a new track.

## Related types

[`GridChunkCoord`](/reference/smoke-world/gridchunkcoord/)
