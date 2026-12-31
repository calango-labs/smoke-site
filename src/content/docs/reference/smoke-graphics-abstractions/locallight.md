---
title: "LocalLight"
description: "Portable point or spot light in linear RGB and world-space coordinates."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Portable point or spot light in linear RGB and world-space coordinates.

```csharp
public readonly struct LocalLight : IEquatable<LocalLight>
```

## Properties

### Direction

```csharp
public Vector3 Direction { get; }
```

Normalized spot cone axis in world space, or `Zero` for omnidirectional point lights.

### OuterCosine

```csharp
public float OuterCosine { get; }
```

Cosine of the outer spot cone half-angle, or `-1` for omnidirectional point lights.

### CastsShadow

```csharp
public bool CastsShadow { get; }
```

Whether this local light requests a dedicated shadow map layer (supported for priority spot lights).

### ShadowNearMeters

```csharp
public float ShadowNearMeters { get; }
```

Near plane of the spot shadow in metres, or 0 for the default. Occluders closer to the lamp than this cast no shadow: a lamp carried on the body passes its carrier's arms and weapon.

### BeamProfile

```csharp
public LocalLightBeamProfile BeamProfile { get; }
```

Local beam profile ([`LocalLightBeamProfile.Circular`](/reference/smoke-graphics-abstractions/locallightbeamprofile/) for point and legacy spot lights).

### UpAxis

```csharp
public Vector3 UpAxis { get; }
```

Normalized reference up axis for elliptical spotlights (orthogonalized against [`LocalLight.Direction`](/reference/smoke-graphics-abstractions/locallight/)).

### InnerHorizontalTangent

```csharp
public float InnerHorizontalTangent { get; }
```

Horizontal inner cone tangent for elliptical spotlights (0 for circular lights).

### OuterHorizontalTangent

```csharp
public float OuterHorizontalTangent { get; }
```

Horizontal outer cone tangent for elliptical spotlights (0 for circular lights).

### InnerVerticalTangent

```csharp
public float InnerVerticalTangent { get; }
```

Vertical inner cone tangent for elliptical spotlights (0 for circular lights).

### OuterVerticalTangent

```csharp
public float OuterVerticalTangent { get; }
```

Vertical outer cone tangent for elliptical spotlights (0 for circular lights).

Signatures without a description:

```csharp
public Vector3 Position { get; }
public Vector3 Color { get; }
public float Intensity { get; }
public float Range { get; }
public float InnerCosine { get; }
```

## Methods

### Point(Vector3, Vector3, float, float)

```csharp
public static LocalLight Point(Vector3 position, Vector3 color, float intensity, float range)
```

Creates an omnidirectional point light with smooth distance attenuation up to `range`.

### Spot(Vector3, Vector3, Vector3, float, float, float, float, bool, float)

```csharp
public static LocalLight Spot(Vector3 position, Vector3 direction, Vector3 color, float intensity, float range, float innerConeRadians, float outerConeRadians, bool castsShadow = false, float shadowNearMeters = 0)
```

Creates a directional spot light with inner and outer cone falloff angles in radians.

### EllipticalSpot(Vector3, Vector3, Vector3, Vector3, float, float, float, float, float, float, LocalLightBeamProfile, bool, float)

```csharp
public static LocalLight EllipticalSpot(Vector3 position, Vector3 direction, Vector3 upAxis, Vector3 color, float intensity, float range, float innerHorizontalRadians, float outerHorizontalRadians, float innerVerticalRadians, float outerVerticalRadians, LocalLightBeamProfile beamProfile = LocalLightBeamProfile.Elliptical, bool castsShadow = false, float shadowNearMeters = 0)
```

Creates an oriented elliptical spot light with independent horizontal and vertical half-angle cones. When `beamProfile` is [`LocalLightBeamProfile.AutomotiveLowBeam`](/reference/smoke-graphics-abstractions/locallightbeamprofile/), applies a smooth horizon cutoff above the optical axis to concentrate energy on the road ahead.

## Operators

```csharp
public static bool operator !=(LocalLight left, LocalLight right)
public static bool operator ==(LocalLight left, LocalLight right)
```

## Related types

[`LocalLightBeamProfile`](/reference/smoke-graphics-abstractions/locallightbeamprofile/)
