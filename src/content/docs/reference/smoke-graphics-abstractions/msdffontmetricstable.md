---
title: "MsdfFontMetricsTable"
description: "Allocation-free MSDF glyph lookup covering ASCII and Portuguese Latin-1 codepoints (U+0000..U+00FF)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/UITypography.cs)

Allocation-free MSDF glyph lookup covering ASCII and Portuguese Latin-1 codepoints (U+0000..U+00FF).

```csharp
public sealed class MsdfFontMetricsTable
```

## Constructors

```csharp
public MsdfFontMetricsTable(float pixelRange = 4, MsdfGlyphMetrics? fallback = null)
```

## Fields

```csharp
public const int CodepointTableSize = 256
```

## Properties

```csharp
public float PixelRange { get; }
```

## Methods

```csharp
public void SetGlyph(char codepoint, in MsdfGlyphMetrics metrics)
public MsdfGlyphMetrics GetGlyph(char codepoint)
public static MsdfFontMetricsTable CreateMonospaceFallback(float advanceEm = 0.6, float pixelRange = 4)
```

## Related types

[`MsdfGlyphMetrics`](/reference/smoke-graphics-abstractions/msdfglyphmetrics/)
