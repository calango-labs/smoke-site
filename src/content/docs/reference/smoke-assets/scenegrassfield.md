---
title: "SceneGrassField"
description: "GPU-placed grass on a landscape, in place of the grass model's blades and cards."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

GPU-placed grass on a landscape, in place of the grass model's blades and cards. Colours are linear RGB; the ground under the grass takes them too.

```csharp
public sealed record SceneGrassField : IEquatable<SceneGrassField>
```

## Constructors

### SceneGrassField(SceneVector, SceneVector, SceneVector, SceneVector, SceneVector, float, float, float, float, float)

```csharp
public SceneGrassField(SceneVector RootColor, SceneVector TipColor, SceneVector DryColor, SceneVector BlossomColor, SceneVector AccentBlossomColor, float BladeHeight, float BladeWidth, float Spacing, float DryShare, float BlossomShare)
```

GPU-placed grass on a landscape, in place of the grass model's blades and cards. Colours are linear RGB; the ground under the grass takes them too.

## Properties

```csharp
public SceneVector RootColor { get; init; }
public SceneVector TipColor { get; init; }
public SceneVector DryColor { get; init; }
public SceneVector BlossomColor { get; init; }
public SceneVector AccentBlossomColor { get; init; }
public float BladeHeight { get; init; }
public float BladeWidth { get; init; }
public float Spacing { get; init; }
public float DryShare { get; init; }
public float BlossomShare { get; init; }
public SceneVector? MidColor { get; init; }
public float? ClumpStrength { get; init; }
public float? ViewSpaceThicken { get; init; }
public float? NormalRounding { get; init; }
public float? Translucency { get; init; }
public float? SpecularStrength { get; init; }
public float? SpecularPower { get; init; }
public float? ShadowSoftness { get; init; }
public float? AmbientOcclusion { get; init; }
public float? WindGustStrength { get; init; }
public float? WindFlutterStrength { get; init; }
public bool? CastShadows { get; init; }
public float? BareGround { get; init; }
[JsonIgnore]
public GrassFieldStyle Style { get; }
```

## Operators

```csharp
public static bool operator !=(SceneGrassField? left, SceneGrassField? right)
public static bool operator ==(SceneGrassField? left, SceneGrassField? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/), [`GrassFieldStyle`](/reference/smoke-graphics-abstractions/grassfieldstyle/)
