---
title: "RainRegion"
description: "Forms a drifting rain cell with a continuous core, a feathered edge, and dry ground outside its footprint."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/RainRegion.cs)

Forms a drifting rain cell with a continuous core, a feathered edge, and dry ground outside its footprint.

```csharp
public readonly struct RainRegion : IEquatable<RainRegion>
```

## Constructors

### RainRegion(Vector2, Vector2, float)

```csharp
public RainRegion(Vector2 Origin, Vector2 Radii, float CloudBaseAltitude)
```

Forms a drifting rain cell with a continuous core, a feathered edge, and dry ground outside its footprint.

## Properties

```csharp
public Vector2 Origin { get; init; }
public Vector2 Radii { get; init; }
public float CloudBaseAltitude { get; init; }
```

## Methods

### Sample(in ViewportRainCloud, Vector3)

```csharp
public static float Sample(in ViewportRainCloud cloud, Vector3 position)
```

Local rainfall. The outer part of the cell tapers from the full rate to dry ground.

### SampleAtmosphere(in ViewportRainCloud, Vector3)

```csharp
public static float SampleAtmosphere(in ViewportRainCloud cloud, Vector3 position)
```

Influence on the local light and sky. The haze extends beyond the footprint of falling rain.

Signatures without a description:

```csharp
public ViewportRainCloud Form(Vector2 drift, float intensity)
```

## Operators

```csharp
public static bool operator !=(RainRegion left, RainRegion right)
public static bool operator ==(RainRegion left, RainRegion right)
```

## Related types

[`ViewportRainCloud`](/reference/smoke-graphics-abstractions/viewportraincloud/)
