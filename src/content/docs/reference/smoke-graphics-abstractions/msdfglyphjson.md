---
title: "MsdfGlyphJson"
description: "Public class in Smoke.Graphics.Abstractions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MsdfFontAtlasLoader.cs)

```csharp
public sealed record MsdfGlyphJson : IEquatable<MsdfGlyphJson>
```

## Constructors

```csharp
public MsdfGlyphJson(int Unicode, float Advance, MsdfBoundsJson? PlaneBounds, MsdfBoundsJson? AtlasBounds)
```

## Properties

```csharp
public int Unicode { get; init; }
public float Advance { get; init; }
public MsdfBoundsJson? PlaneBounds { get; init; }
public MsdfBoundsJson? AtlasBounds { get; init; }
```

## Operators

```csharp
public static bool operator !=(MsdfGlyphJson? left, MsdfGlyphJson? right)
public static bool operator ==(MsdfGlyphJson? left, MsdfGlyphJson? right)
```

## Related types

[`MsdfBoundsJson`](/reference/smoke-graphics-abstractions/msdfboundsjson/)
