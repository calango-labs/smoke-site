---
title: "WorldRegionDescriptor"
description: "Lightweight 3D spatial descriptor for a streamable world region."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WorldRegionStreamer.cs)

Lightweight 3D spatial descriptor for a streamable world region.

```csharp
public sealed record WorldRegionDescriptor : IEquatable<WorldRegionDescriptor>
```

## Constructors

### WorldRegionDescriptor(string, Vector3, Vector3, long, string\[\]?)

```csharp
public WorldRegionDescriptor(string RegionId, Vector3 BoundsMin, Vector3 BoundsMax, long EstimatedBytes, string[]? SharedDependencyKeys = null)
```

Lightweight 3D spatial descriptor for a streamable world region.

## Properties

```csharp
public string RegionId { get; init; }
public Vector3 BoundsMin { get; init; }
public Vector3 BoundsMax { get; init; }
public long EstimatedBytes { get; init; }
public string[]? SharedDependencyKeys { get; init; }
```

## Methods

### DistanceToPoint3D(Vector3)

```csharp
public float DistanceToPoint3D(Vector3 point)
```

3D Euclidean distance from `point` to this region's AABB (0 when inside).

## Operators

```csharp
public static bool operator !=(WorldRegionDescriptor? left, WorldRegionDescriptor? right)
public static bool operator ==(WorldRegionDescriptor? left, WorldRegionDescriptor? right)
```
