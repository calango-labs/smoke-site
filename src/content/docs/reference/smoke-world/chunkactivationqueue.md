---
title: "ChunkActivationQueue"
description: "Tracks pending grid activations and yields the nearest one, breaking ties in row order."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/ChunkActivationQueue.cs)

Tracks pending grid activations and yields the nearest one, breaking ties in row order.

```csharp
public sealed class ChunkActivationQueue
```

## Constructors

```csharp
public ChunkActivationQueue(int width, int height)
```

## Properties

```csharp
public int Count { get; }
```

## Methods

### Enqueue(int, int)

```csharp
public void Enqueue(int index, int itemCount)
```

Queue a fixed number of items. Repeated requests preserve progress until removal or completion.

### TryTakeNearest(GridChunkCoord, int, out int, out int, out int)

```csharp
public bool TryTakeNearest(GridChunkCoord focus, int budget, out int index, out int start, out int count)
```

Take a bounded slice. An unfinished chunk competes again at the next focus.

Signatures without a description:

```csharp
public void Enqueue(int index)
public void Remove(int index)
public bool TryTakeNearest(GridChunkCoord focus, out int index)
public void Clear()
```

## Related types

[`GridChunkCoord`](/reference/smoke-world/gridchunkcoord/)
