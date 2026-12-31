---
title: "FoliagePalette"
description: "Gradient map for foliage cards (MeshMaterial.FoliageColors): the card's brightness picks a colour between a shade and a light, and world-space noise picks between two such pairs, so a field shifts between, say, straw gold and olive green without any change to the texture."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshData.cs)

Gradient map for foliage cards ([`MeshMaterial.FoliageColors`](/reference/smoke-graphics-abstractions/meshmaterial/)): the card's brightness picks a colour between a shade and a light, and world-space noise picks between two such pairs, so a field shifts between, say, straw gold and olive green without any change to the texture. Colours are linear RGB.

```csharp
public readonly struct FoliagePalette : IEquatable<FoliagePalette>
```

## Constructors

### FoliagePalette(Vector3, Vector3, Vector3, Vector3)

```csharp
public FoliagePalette(Vector3 ShadeA, Vector3 LightA, Vector3 ShadeB, Vector3 LightB)
```

Gradient map for foliage cards ([`MeshMaterial.FoliageColors`](/reference/smoke-graphics-abstractions/meshmaterial/)): the card's brightness picks a colour between a shade and a light, and world-space noise picks between two such pairs, so a field shifts between, say, straw gold and olive green without any change to the texture. Colours are linear RGB.

## Properties

### VertexShading

```csharp
public bool VertexShading { get; init; }
```

Takes the shade-to-light position from the vertex colour (dark root, light tip) instead of the card's texture brightness, so geometry without any texture, such as procedural grass blades, can use the palette.

Signatures without a description:

```csharp
public Vector3 ShadeA { get; init; }
public Vector3 LightA { get; init; }
public Vector3 ShadeB { get; init; }
public Vector3 LightB { get; init; }
```

## Operators

```csharp
public static bool operator !=(FoliagePalette left, FoliagePalette right)
public static bool operator ==(FoliagePalette left, FoliagePalette right)
```
