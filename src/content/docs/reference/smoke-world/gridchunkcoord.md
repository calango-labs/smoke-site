---
title: "GridChunkCoord"
description: "Integer coordinate of a 2D open-world streaming chunk."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/GridChunkResidency.cs)

Integer coordinate of a 2D open-world streaming chunk.

```csharp
public readonly struct GridChunkCoord : IEquatable<GridChunkCoord>
```

## Constructors

### GridChunkCoord(int, int)

```csharp
public GridChunkCoord(int X, int Z)
```

Integer coordinate of a 2D open-world streaming chunk.

## Properties

```csharp
public int X { get; init; }
public int Z { get; init; }
```

## Methods

```csharp
public int ChebyshevDistanceTo(GridChunkCoord other)
public static GridChunkCoord FromWorldPosition(Vector3 worldPos, float chunkSizeMeters)
public static GridChunkCoord FromWorldPositionClamped(Vector3 worldPosition, float chunkSizeMeters, int gridWidth, int gridHeight)
public (GridChunkCoord Min, GridChunkCoord Max) GetWindow(int radius, int gridWidth, int gridHeight)
```

## Operators

```csharp
public static bool operator !=(GridChunkCoord left, GridChunkCoord right)
public static bool operator ==(GridChunkCoord left, GridChunkCoord right)
```
