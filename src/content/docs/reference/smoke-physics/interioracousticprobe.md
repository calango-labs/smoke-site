---
title: "InteriorAcousticProbe"
description: "Snapshot of roof cover, wall distances, and opening ratio around an acoustic origin."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/SpatialAudioOcclusion.cs)

Snapshot of roof cover, wall distances, and opening ratio around an acoustic origin.

```csharp
public readonly struct InteriorAcousticProbe : IEquatable<InteriorAcousticProbe>
```

## Constructors

### InteriorAcousticProbe(bool, float, float, int, float, float)

```csharp
public InteriorAcousticProbe(bool IsCovered, float CeilingDistanceMeters, float AverageWallDistanceMeters, int WallHitCount, float Confinement01, float OpenRatio01)
```

Snapshot of roof cover, wall distances, and opening ratio around an acoustic origin.

## Properties

```csharp
public bool IsCovered { get; init; }
public float CeilingDistanceMeters { get; init; }
public float AverageWallDistanceMeters { get; init; }
public int WallHitCount { get; init; }
public float Confinement01 { get; init; }
public float OpenRatio01 { get; init; }
public bool IsLargeConcreteHall { get; }
public float ReflectionPressureGain { get; }
public float OpeningLeakFactor01 { get; }
```

## Operators

```csharp
public static bool operator !=(InteriorAcousticProbe left, InteriorAcousticProbe right)
public static bool operator ==(InteriorAcousticProbe left, InteriorAcousticProbe right)
```
