---
title: "NavMeshTileSet"
description: "Pre-baked tile-cache layers for one rectangular region of the world, positioned on the streaming grid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshWorld.Streaming.cs)

Pre-baked tile-cache layers for one rectangular region of the world, positioned on the streaming grid. Produced by [`NavMeshWorld.BakeTiles`](/reference/smoke-navigation/navmeshworld/), stored as a blob, and loaded back with [`NavMeshTileSet.Read`](/reference/smoke-navigation/navmeshtileset/).

```csharp
public sealed class NavMeshTileSet
```

## Properties

### Empty

```csharp
public static NavMeshTileSet Empty { get; }
```

A set with no tiles and no links; adding it to a world is a no-op.

### SerializedSizeBytes

```csharp
public int SerializedSizeBytes { get; }
```

Raw tile and link payload size, including the format header.

Signatures without a description:

```csharp
public int TileCount { get; }
public int LinkCount { get; }
public bool IsEmpty { get; }
```

## Methods

### ToArray()

```csharp
public byte[] ToArray()
```

Serializes the set into a self-contained little-endian blob.

### ToCompressedArray()

```csharp
public byte[] ToCompressedArray()
```

Serializes the tile set with Zstandard compression (`SMNZ`) when smaller than the raw `SMNT` payload.

### Read(ReadOnlySpan&lt;byte>)

```csharp
public static NavMeshTileSet Read(ReadOnlySpan<byte> bytes)
```

Parses a raw (`SMNT`) or Zstandard-compressed (`SMNZ`) blob written by this class.

### Read(ReadOnlySpan&lt;byte>, int)

```csharp
public static NavMeshTileSet Read(ReadOnlySpan<byte> bytes, int maxDecodedBytes)
```

Limits the raw payload before allocating the decompression buffer or materializing tiles.
