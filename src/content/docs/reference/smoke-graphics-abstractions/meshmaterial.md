---
title: "MeshMaterial"
description: "Material factors shared by all indices in a mesh primitive."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshData.cs)

Material factors shared by all indices in a mesh primitive.

```csharp
public readonly struct MeshMaterial : IEquatable<MeshMaterial>
```

## Constructors

### MeshMaterial(string, float, float, float, float, float, float)

```csharp
public MeshMaterial(string Name, float Red, float Green, float Blue, float Alpha, float Metallic, float Roughness)
```

Material factors shared by all indices in a mesh primitive.

## Fields

### SplatShoreHeightMeters

```csharp
public const float SplatShoreHeightMeters = 1
```

Height above water that the alpha of the splat control map reaches at 255. The shader assumes 1 m.

## Properties

### EmissiveRed

```csharp
public float EmissiveRed { get; init; }
```

Optional linear RGB self-illumination added independently of lighting and shadows.

### BreaksUpTiling

```csharp
public bool BreaksUpTiling { get; init; }
```

Hides texture repetition on large terrain: blends a second rotated, rescaled sample over UVs that repeat past 0..1 and modulates rough surfaces with low-frequency world-space color waves. Leave it off for texture atlases, trim sheets, walls and paving, where the second sample lands on unrelated texels and the waves read as stripes.

### TerrainSplat

```csharp
public bool TerrainSplat { get; init; }
```

Terrain splat: ground layers tiled in world metres (the UVs are world XZ), weighted per pixel by a control map covering [`MeshMaterial.ControlRect`](/reference/smoke-graphics-abstractions/meshmaterial/). Layers blend by height, and steep slopes turn to rock (layer 2) on their own. Needs the three splat textures and a tile size per layer ([`MeshMaterial.SplatLayerMetersA`](/reference/smoke-graphics-abstractions/meshmaterial/), [`MeshMaterial.SplatLayerMetersB`](/reference/smoke-graphics-abstractions/meshmaterial/)).

### SplatAlbedoTextureIndex

```csharp
public int? SplatAlbedoTextureIndex { get; init; }
```

The terrain splat's 2D-array images (one layer per ground layer): the albedo array holds colour in RGB and the layer height in alpha; the normal array is packed for BC3 as roughness in R, the tangent-space normal's Y in G and its X in A (the shader rebuilds Z). All three splat indices are set together.

### SplatControlTextureIndex

```csharp
public int? SplatControlTextureIndex { get; init; }
```

RGBA8 control map: R is the base layer index, G the overlay layer index and B the overlay weight (0–255). It is read texel by texel and blended in the shader, so the layer indices are never filtered. A is how far the ground stands above nearby water, which soaks it: 0 at the waterline, 255 from [`MeshMaterial.SplatShoreHeightMeters`](/reference/smoke-graphics-abstractions/meshmaterial/) up or where no water is near.

### ControlRect

```csharp
public SplatControlRect ControlRect { get; init; }
```

World-space XZ rectangle in metres that the control map covers.

### SplatLayerMetersA

```csharp
public Vector4 SplatLayerMetersA { get; init; }
```

Size in metres of one tile of splat layers 0-3 (x..w) and 4-7 ([`MeshMaterial.SplatLayerMetersB`](/reference/smoke-graphics-abstractions/meshmaterial/)), for example the real scan size of a Megascans surface. Every layer the arrays hold needs a positive size.

### SplatLayerMetersB

```csharp
public Vector4 SplatLayerMetersB { get; init; }
```

Tile size in metres of splat layers 4-7; see [`MeshMaterial.SplatLayerMetersA`](/reference/smoke-graphics-abstractions/meshmaterial/).

### SoftVolume

```csharp
public bool SoftVolume { get; init; }
```

A blended volume (mist, smoke shell): the opacity fades where the surface turns edge-on to the camera, so the silhouette dissolves instead of drawing a hard outline. Needs [`MaterialAlphaMode.Blend`](/reference/smoke-graphics-abstractions/materialalphamode/).

### SoftParticleDistance

```csharp
public float SoftParticleDistance { get; init; }
```

World-space depth fade distance in metres for soft particles ([`MaterialAlphaMode.Blend`](/reference/smoke-graphics-abstractions/materialalphamode/)). Values greater than zero smoothly fade particle alpha near opaque scene geometry to avoid hard intersections.

### FoliageCard

```csharp
public bool FoliageCard { get; init; }
```

Foliage cards (grass, leaves): both faces keep the authored vertex normal instead of flipping it on back faces, so double-sided cards with upward normals are lit like the ground they grow from.

### FoliageColors

```csharp
public FoliagePalette? FoliageColors { get; init; }
```

Recolours a foliage card through a gradient map instead of using the texture's own colours (needs [`MeshMaterial.FoliageCard`](/reference/smoke-graphics-abstractions/meshmaterial/)). The texture then only supplies the blade shading; null keeps its colours.

### SplatRockLayer

```csharp
public int SplatRockLayer { get; init; }
```

Terrain splat layer index \[0..7\] selected automatically on steep rock slopes (default 2).

### SplatBareGround

```csharp
public float SplatBareGround { get; init; }
```

Rough share \[0..1\] of the terrain splat's grass layer (0) that opens onto the soil layer (1), in the same places where a grass field with the same [`GrassFieldStyle.BareGround`](/reference/smoke-graphics-abstractions/grassfieldstyle/) grows no lawn (default 0).

### SubsurfaceStrength

```csharp
public float SubsurfaceStrength { get; init; }
```

Wrap/back-scatter subsurface scattering strength \[0..1\] for skin, foliage, and thin organics.

### SubsurfaceColor

```csharp
public Vector3 SubsurfaceColor { get; init; }
```

Linear RGB subsurface scattering tint \[0..1\] applied when [`MeshMaterial.SubsurfaceStrength`](/reference/smoke-graphics-abstractions/meshmaterial/) is positive.

### SubsurfaceWrap

```csharp
public float SubsurfaceWrap { get; init; }
```

Hemisphere wrap factor \[0..1\] softening the light terminator when [`MeshMaterial.SubsurfaceStrength`](/reference/smoke-graphics-abstractions/meshmaterial/) is positive.

### ClearcoatStrength

```csharp
public float ClearcoatStrength { get; init; }
```

Secondary dielectric clearcoat lobe intensity \[0..1\] for lacquered surfaces and painted vehicle bodies.

### ClearcoatRoughness

```csharp
public float ClearcoatRoughness { get; init; }
```

Roughness of the secondary clearcoat lobe \[0.04..1\] (default 0.1).

### Transmission

```csharp
public float Transmission { get; init; }
```

Optical transmission factor \[0..1\] for glass, windows, and scopes. Zero keeps the material opaque.

### Ior

```csharp
public float Ior { get; init; }
```

Dielectric index of refraction \[1.0..2.5\] (default 1.5, matching standard dielectric F0 = 0.04).

### Thickness

```csharp
public float Thickness { get; init; }
```

Optical thickness in metres (>= 0) for glass refraction offset and Beer-Lambert attenuation (0 = thin-walled).

### AttenuationColor

```csharp
public Vector3 AttenuationColor { get; init; }
```

Linear RGB attenuation tint \[0..1\] applied to transmitted light when [`MeshMaterial.Transmission`](/reference/smoke-graphics-abstractions/meshmaterial/) is positive.

### AnisotropyStrength

```csharp
public float AnisotropyStrength { get; init; }
```

Specular microfacet anisotropy \[-1..1\] aligned with vertex tangent/bitangent (0 = isotropic).

### ActiveProfileFeatures

```csharp
public MaterialProfileFeatures ActiveProfileFeatures { get; }
```

Bitmask of active extended PBR profile features on this material.

### HasExtendedPbrProfile

```csharp
public bool HasExtendedPbrProfile { get; }
```

True when any extended PBR feature (clearcoat, subsurface, transmission, anisotropy) is active.

### IsTransmissive

```csharp
public bool IsTransmissive { get; }
```

True when optical transmission/refraction is enabled on this material.

### UsesTranslucentPass

```csharp
public bool UsesTranslucentPass { get; }
```

True when this material renders in the translucent pass (alpha-blended or optically transmissive).

### CustomShader

```csharp
public MaterialShaderHandle CustomShader { get; init; }
```

Optional custom material shader registered with [`IMaterialShaderRegistry`](/reference/smoke-graphics-abstractions/imaterialshaderregistry/).

### CustomParams0

```csharp
public Vector4 CustomParams0 { get; init; }
```

Custom per-material shader parameters exposed as `material.customParams[0..3]`.

### CustomParams1

```csharp
public Vector4 CustomParams1 { get; init; }
```

Custom per-material shader parameters exposed as `material.customParams[0..3]`.

### CustomParams2

```csharp
public Vector4 CustomParams2 { get; init; }
```

Custom per-material shader parameters exposed as `material.customParams[0..3]`.

### CustomParams3

```csharp
public Vector4 CustomParams3 { get; init; }
```

Custom per-material shader parameters exposed as `material.customParams[0..3]`.

Signatures without a description:

```csharp
public string Name { get; init; }
public float Red { get; init; }
public float Green { get; init; }
public float Blue { get; init; }
public float Alpha { get; init; }
public float Metallic { get; init; }
public float Roughness { get; init; }
public static MeshMaterial PreviewDefault { get; }
public int? BaseColorTextureIndex { get; init; }
public int? NormalTextureIndex { get; init; }
public float NormalScale { get; init; }
public int? MetallicRoughnessTextureIndex { get; init; }
public int? OcclusionTextureIndex { get; init; }
public float OcclusionStrength { get; init; }
public int? EmissiveTextureIndex { get; init; }
public float EmissiveGreen { get; init; }
public float EmissiveBlue { get; init; }
public MaterialAlphaMode AlphaMode { get; init; }
public MaterialShaderPreset ShaderPreset { get; init; }
public float AlphaCutoff { get; init; }
public bool DoubleSided { get; init; }
public int? SplatNormalTextureIndex { get; init; }
```

## Methods

### WithClearcoat(in ClearcoatProfile)

```csharp
public MeshMaterial WithClearcoat(in ClearcoatProfile profile)
```

Returns a copy of this material with the validated clearcoat profile applied.

### WithSubsurface(in SubsurfaceProfile)

```csharp
public MeshMaterial WithSubsurface(in SubsurfaceProfile profile)
```

Returns a copy of this material with the validated subsurface scattering profile applied.

### WithTransmission(in TransmissionProfile)

```csharp
public MeshMaterial WithTransmission(in TransmissionProfile profile)
```

Returns a copy of this material with the validated glass/transmission profile applied.

## Operators

```csharp
public static bool operator !=(MeshMaterial left, MeshMaterial right)
public static bool operator ==(MeshMaterial left, MeshMaterial right)
```

## Related types

[`ClearcoatProfile`](/reference/smoke-graphics-abstractions/clearcoatprofile/), [`FoliagePalette`](/reference/smoke-graphics-abstractions/foliagepalette/), [`MaterialAlphaMode`](/reference/smoke-graphics-abstractions/materialalphamode/), [`MaterialProfileFeatures`](/reference/smoke-graphics-abstractions/materialprofilefeatures/), [`MaterialShaderHandle`](/reference/smoke-graphics-abstractions/materialshaderhandle/), [`MaterialShaderPreset`](/reference/smoke-graphics-abstractions/materialshaderpreset/), [`SplatControlRect`](/reference/smoke-graphics-abstractions/splatcontrolrect/), [`SubsurfaceProfile`](/reference/smoke-graphics-abstractions/subsurfaceprofile/), [`TransmissionProfile`](/reference/smoke-graphics-abstractions/transmissionprofile/)
