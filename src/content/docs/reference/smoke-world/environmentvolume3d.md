---
title: "EnvironmentVolume3D"
description: "Axis-aligned 3D environment volume with overlap priority and optional region ownership."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EnvironmentGraph3D.cs)

Axis-aligned 3D environment volume with overlap priority and optional region ownership.

```csharp
public readonly struct EnvironmentVolume3D : IEquatable<EnvironmentVolume3D>
```

## Constructors

### EnvironmentVolume3D(EnvironmentVolumeId, Vector3, Vector3, float, int, int)

```csharp
public EnvironmentVolume3D(EnvironmentVolumeId Id, Vector3 Center, Vector3 Size, float ReachBelow = 0, int Priority = 0, int RegionTag = 0)
```

Axis-aligned 3D environment volume with overlap priority and optional region ownership.

## Properties

```csharp
public EnvironmentVolumeId Id { get; init; }
public Vector3 Center { get; init; }
public Vector3 Size { get; init; }
public float ReachBelow { get; init; }
public int Priority { get; init; }
public int RegionTag { get; init; }
```

## Operators

```csharp
public static bool operator !=(EnvironmentVolume3D left, EnvironmentVolume3D right)
public static bool operator ==(EnvironmentVolume3D left, EnvironmentVolume3D right)
```

## Related types

[`EnvironmentVolumeId`](/reference/smoke-world/environmentvolumeid/)
