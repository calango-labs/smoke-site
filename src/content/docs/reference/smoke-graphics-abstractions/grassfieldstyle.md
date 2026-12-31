---
title: "GrassFieldStyle"
description: "Look of a GPU grass field."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GrassField.cs)

Look of a GPU grass field. Colours are linear RGB.

```csharp
public sealed record GrassFieldStyle : IEquatable<GrassFieldStyle>
```

## Constructors

```csharp
public GrassFieldStyle()
```

## Properties

### MidColor

```csharp
public Vector3? MidColor { get; init; }
```

Mid-blade colour in the tri-tone vertical gradient (Root → Mid → Tip). When null, blends RootColor and TipColor.

### DryColor

```csharp
public Vector3 DryColor { get; init; }
```

Tip colour of the dry patches; the field drifts between it and [`GrassFieldStyle.TipColor`](/reference/smoke-graphics-abstractions/grassfieldstyle/).

### Spacing

```csharp
public float Spacing { get; init; }
```

Distance between blades beside the camera. It doubles with every ring.

### DryShare

```csharp
public float DryShare { get; init; }
```

Share 0-1 of the dry patches in the field.

### BlossomShare

```csharp
public float BlossomShare { get; init; }
```

Share 0-1 of flowering stems inside a flower patch.

### ClumpStrength

```csharp
public float ClumpStrength { get; init; }
```

Spatial clumping pull in metres that gathers blades into organic tufts.

### ViewSpaceThicken

```csharp
public float ViewSpaceThicken { get; init; }
```

View-space edge thickening factor (0 disables; 1 matches Ghost of Tsushima / GrassFlow).

### NormalRounding

```csharp
public float NormalRounding { get; init; }
```

Normal rotation fraction of PI across the blade width for per-pixel spherical rounding (0..0.5).

### Translucency

```csharp
public float Translucency { get; init; }
```

View-dependent backlit subsurface scattering strength.

### SpecularStrength

```csharp
public float SpecularStrength { get; init; }
```

Specular sheen intensity on bent upper blades along wind waves.

### SpecularPower

```csharp
public float SpecularPower { get; init; }
```

Blinn-Phong specular exponent for tip sheen.

### ShadowSoftness

```csharp
public float ShadowSoftness { get; init; }
```

Softens directional shadows near the root of each blade to avoid harsh black patches.

### AmbientOcclusion

```csharp
public float AmbientOcclusion { get; init; }
```

Root-to-tip ambient occlusion strength.

### WindGustStrength

```csharp
public float WindGustStrength { get; init; }
```

Macro gust wave bend multiplier.

### WindFlutterStrength

```csharp
public float WindFlutterStrength { get; init; }
```

High-frequency per-blade and tip flutter strength.

### CastShadows

```csharp
public bool CastShadows { get; init; }
```

Whether near-camera LOD0 blades cast directional shadows into cascade 0.

### BareGround

```csharp
public float BareGround { get; init; }
```

Rough share 0-1 of the field that opens onto bare soil with lone tussocks. The terrain under the field takes the same value ([`MeshMaterial.SplatBareGround`](/reference/smoke-graphics-abstractions/meshmaterial/)), so its grass layer gives way to soil in the same places.

Signatures without a description:

```csharp
public Vector3 RootColor { get; init; }
public Vector3 TipColor { get; init; }
public Vector3 BlossomColor { get; init; }
public Vector3 AccentBlossomColor { get; init; }
public float BladeHeight { get; init; }
public float BladeWidth { get; init; }
public Vector3 EffectiveMidColor { get; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(GrassFieldStyle? left, GrassFieldStyle? right)
public static bool operator ==(GrassFieldStyle? left, GrassFieldStyle? right)
```
