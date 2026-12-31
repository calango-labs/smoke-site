---
title: "MsdfFontAtlasSet"
description: "Complete 3-role MSDF typography bundle (TypewriterHeader, FieldReportBody, AnalogTabularNumber)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MsdfFontAtlasLoader.cs)

Complete 3-role MSDF typography bundle (TypewriterHeader, FieldReportBody, AnalogTabularNumber).

```csharp
public sealed class MsdfFontAtlasSet
```

## Constructors

```csharp
public MsdfFontAtlasSet(MsdfFontAtlas header, MsdfFontAtlas body, MsdfFontAtlas tabular, MsdfFontAtlas? icons = null)
```

## Fields

### RoleCount

```csharp
public const int RoleCount = 4
```

Number of atlases a set holds, one per [`FontRole`](/reference/smoke-graphics-abstractions/fontrole/).

## Properties

```csharp
public MsdfFontAtlas Header { get; }
public MsdfFontAtlas Body { get; }
public MsdfFontAtlas Tabular { get; }
public MsdfFontAtlas Icons { get; }
```

## Methods

```csharp
public MsdfFontAtlas GetAtlas(FontRole role)
public MsdfFontMetricsTable GetMetrics(FontRole role)
public static MsdfFontAtlasSet CreateMonospaceFallback()
```

## Related types

[`FontRole`](/reference/smoke-graphics-abstractions/fontrole/), [`MsdfFontAtlas`](/reference/smoke-graphics-abstractions/msdffontatlas/), [`MsdfFontMetricsTable`](/reference/smoke-graphics-abstractions/msdffontmetricstable/)
