---
title: "GrassFieldBuilder"
description: "Samples a world's heightmap, grass cover and water into the description of a GPU grass field."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/GrassFieldBuilder.cs)

Samples a world's heightmap, grass cover and water into the description of a GPU grass field.

```csharp
public static class GrassFieldBuilder
```

## Fields

```csharp
public const float DefaultCoverStepMeters = 2
```

## Methods

### Build(GrassFieldStyle, in WorldHeightmapDescriptor, ushort\[\], Func&lt;float, float, float>, WaterDepthGrid, float)

```csharp
public static GrassFieldDescription Build(GrassFieldStyle style, in WorldHeightmapDescriptor heightmap, ushort[] heightSamples, Func<float, float, float> cover, WaterDepthGrid water, float coverStep = 2)
```

- `cover`: Grass density 0-1 at world X, Z. It is called from several threads.

## Related types

[`GrassFieldDescription`](/reference/smoke-graphics-abstractions/grassfielddescription/), [`GrassFieldStyle`](/reference/smoke-graphics-abstractions/grassfieldstyle/), [`WorldHeightmapDescriptor`](/reference/smoke-physics/worldheightmapdescriptor/), [`WaterDepthGrid`](/reference/smoke-world/waterdepthgrid/)
