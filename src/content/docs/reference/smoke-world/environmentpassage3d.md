---
title: "EnvironmentPassage3D"
description: "Mutable passage connecting two volumes with consumer-opaque state flags and transmission coefficients."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EnvironmentGraph3D.cs)

Mutable passage connecting two volumes with consumer-opaque state flags and transmission coefficients.

```csharp
public readonly struct EnvironmentPassage3D : IEquatable<EnvironmentPassage3D>
```

## Constructors

### EnvironmentPassage3D(EnvironmentPassageId, EnvironmentVolumeId, EnvironmentVolumeId, Vector3, ulong, int)

```csharp
public EnvironmentPassage3D(EnvironmentPassageId Id, EnvironmentVolumeId VolumeA, EnvironmentVolumeId VolumeB, Vector3 PortalPosition, ulong StateFlags = 0, int RegionTag = 0)
```

Mutable passage connecting two volumes with consumer-opaque state flags and transmission coefficients.

## Properties

```csharp
public EnvironmentPassageId Id { get; init; }
public EnvironmentVolumeId VolumeA { get; init; }
public EnvironmentVolumeId VolumeB { get; init; }
public Vector3 PortalPosition { get; init; }
public ulong StateFlags { get; init; }
public int RegionTag { get; init; }
```

## Operators

```csharp
public static bool operator !=(EnvironmentPassage3D left, EnvironmentPassage3D right)
public static bool operator ==(EnvironmentPassage3D left, EnvironmentPassage3D right)
```

## Related types

[`EnvironmentPassageId`](/reference/smoke-world/environmentpassageid/), [`EnvironmentVolumeId`](/reference/smoke-world/environmentvolumeid/)
