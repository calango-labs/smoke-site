---
title: "RibbonTrailConfig"
description: "Configuration for a zero-allocation RibbonTrailSystem."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/RibbonTrailSystem.cs)

Configuration for a zero-allocation [`RibbonTrailSystem`](/reference/smoke-graphics-abstractions/ribbontrailsystem/).

```csharp
public readonly struct RibbonTrailConfig : IEquatable<RibbonTrailConfig>
```

## Constructors

```csharp
public RibbonTrailConfig()
```

## Properties

### LifetimeSeconds

```csharp
public float LifetimeSeconds { get; init; }
```

Duration in seconds that each emitted trail point remains alive.

### MinPointDistance

```csharp
public float MinPointDistance { get; init; }
```

Minimum world-space distance between consecutive trail points.

### StartWidth

```csharp
public float StartWidth { get; init; }
```

Ribbon width in metres at the newest (head) end of the trail.

### EndWidth

```csharp
public float EndWidth { get; init; }
```

Ribbon width in metres at the oldest (tail) end of the trail.

### StartColor

```csharp
public Vector3 StartColor { get; init; }
```

Linear RGB color at the newest (head) end of the trail.

### EndColor

```csharp
public Vector3 EndColor { get; init; }
```

Linear RGB color at the oldest (tail) end of the trail.

### StartOpacity

```csharp
public float StartOpacity { get; init; }
```

Opacity at the newest (head) end of the trail (0..1).

### EndOpacity

```csharp
public float EndOpacity { get; init; }
```

Opacity at the oldest (tail) end of the trail (0..1).

### Alignment

```csharp
public RibbonAlignment Alignment { get; init; }
```

How the ribbon width axis is oriented.

### CustomUpAxis

```csharp
public Vector3 CustomUpAxis { get; init; }
```

Fallback surface normal used when [`RibbonTrailConfig.Alignment`](/reference/smoke-graphics-abstractions/ribbontrailconfig/) is [`RibbonAlignment.CustomAxis`](/reference/smoke-graphics-abstractions/ribbonalignment/).

### TextureTileLength

```csharp
public float TextureTileLength { get; init; }
```

World-space metres per U texture repeat along the trail. Zero stretches U from 0 (oldest tail) to 1 (newest head).

### SoftParticleDistance

```csharp
public float SoftParticleDistance { get; init; }
```

World-space depth-fade distance in metres for soft particle blending near geometry.

Signatures without a description:

```csharp
public static RibbonTrailConfig ProjectileTrail { get; }
public static RibbonTrailConfig BladeSlash { get; }
public static RibbonTrailConfig WingtipContrail { get; }
public static RibbonTrailConfig TireSkid { get; }
```

## Operators

```csharp
public static bool operator !=(RibbonTrailConfig left, RibbonTrailConfig right)
public static bool operator ==(RibbonTrailConfig left, RibbonTrailConfig right)
```

## Related types

[`RibbonAlignment`](/reference/smoke-graphics-abstractions/ribbonalignment/)
