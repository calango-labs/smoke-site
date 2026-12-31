---
title: "MsdfGlyphMetrics"
description: "Per-glyph MSDF layout and atlas UV bounds in normalized font em coordinates."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/UITypography.cs)

Per-glyph MSDF layout and atlas UV bounds in normalized font em coordinates.

```csharp
public readonly struct MsdfGlyphMetrics
```

## Constructors

```csharp
public MsdfGlyphMetrics(float advanceEm, float planeMinX, float planeMinY, float planeMaxX, float planeMaxY, float uvMinX, float uvMinY, float uvMaxX, float uvMaxY, bool isValid = true)
```

## Properties

```csharp
public float AdvanceEm { get; }
public float PlaneMinX { get; }
public float PlaneMinY { get; }
public float PlaneMaxX { get; }
public float PlaneMaxY { get; }
public float UvMinX { get; }
public float UvMinY { get; }
public float UvMaxX { get; }
public float UvMaxY { get; }
public bool IsValid { get; }
```
