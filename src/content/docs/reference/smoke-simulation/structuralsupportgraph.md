---
title: "StructuralSupportGraph"
description: "Opt-in incremental topological support graph that tracks connectivity from structural pieces to ground/bedrock anchors across loaded and streamed-out regions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/StructuralSupportGraph.cs)

Opt-in incremental topological support graph that tracks connectivity from structural pieces to ground/bedrock anchors across loaded and streamed-out regions.

```csharp
public sealed class StructuralSupportGraph
```

Scope: this graph computes topological connectivity only; it does not compute physical stress, bending moments, material strength, or load distribution. Reactions to a piece becoming [`StructuralSupportStatus.Unsupported`](/reference/smoke-simulation/structuralsupportstatus/) (such as breaking physics constraints or severing logistics connections) belong to the consumer.

Streaming safety: pieces linked to an unloaded neighbor region (either via a node in an unloaded region or via [`StructuralSupportGraph.SetExternalBoundaryLink`](/reference/smoke-simulation/structuralsupportgraph/)) evaluate to [`StructuralSupportStatus.Indeterminate`](/reference/smoke-simulation/structuralsupportstatus/) rather than falsely collapsing as [`StructuralSupportStatus.Unsupported`](/reference/smoke-simulation/structuralsupportstatus/).

## Constructors

```csharp
public StructuralSupportGraph()
```

## Properties

### PieceCount

```csharp
public int PieceCount { get; }
```

Total number of pieces currently registered in the graph.

### LastReevaluatedPieceCount

```csharp
public int LastReevaluatedPieceCount { get; }
```

Number of pieces visited during the most recent incremental update.

## Methods

### AddPiece(int, bool, long, bool)

```csharp
public void AddPiece(int pieceId, bool isAnchor = false, long regionId = 0, bool hasExternalBoundaryLink = false)
```

Adds a new structural piece. Throws if `pieceId` already exists.

### ContainsPiece(int)

```csharp
public bool ContainsPiece(int pieceId)
```

Returns whether a piece exists in the graph.

### GetStatus(int)

```csharp
public StructuralSupportStatus GetStatus(int pieceId)
```

Returns the current topological support status of `pieceId`.

### IsRegionLoaded(long)

```csharp
public bool IsRegionLoaded(long regionId)
```

Returns whether `regionId` is currently marked loaded (default true).

### AddLink(int, int)

```csharp
public bool AddLink(int pieceA, int pieceB)
```

Adds an undirected structural link between two existing pieces. Idempotent if already linked.

### RemoveLink(int, int)

```csharp
public bool RemoveLink(int pieceA, int pieceB)
```

Removes an undirected structural link and incrementally re-evaluates only affected components.

### RemovePiece(int)

```csharp
public bool RemovePiece(int pieceId)
```

Removes a piece and all incident links, incrementally re-evaluating only its former neighbors.

### SetAnchor(int, bool)

```csharp
public void SetAnchor(int pieceId, bool isAnchor)
```

Updates whether a piece acts as a ground/bedrock anchor.

### SetExternalBoundaryLink(int, bool)

```csharp
public void SetExternalBoundaryLink(int pieceId, bool hasExternalBoundaryLink)
```

Marks whether a loaded piece has a structural link extending into an unloaded neighbor region whose pieces are not instantiated in this graph.

### SetRegionLoaded(long, bool)

```csharp
public void SetRegionLoaded(long regionId, bool isLoaded)
```

Marks a region as loaded or unloaded and incrementally re-evaluates affected components.

### CopyUnsupportedPieces(Span&lt;int>)

```csharp
public int CopyUnsupportedPieces(Span<int> destination)
```

Copies all pieces currently in [`StructuralSupportStatus.Unsupported`](/reference/smoke-simulation/structuralsupportstatus/) into `destination`.

### ComputeReferenceStatuses(Dictionary&lt;int, StructuralSupportStatus>)

```csharp
public void ComputeReferenceStatuses(Dictionary<int, StructuralSupportStatus> destination)
```

Computes support statuses from scratch via full-graph BFS for differential verification against incremental updates. Does not mutate the graph's cached statuses.

### Clear()

```csharp
public void Clear()
```

Clears all pieces, links, and unloaded-region markers.

## Related types

[`StructuralSupportStatus`](/reference/smoke-simulation/structuralsupportstatus/)
