---
title: "MsdfAtlasJsonDocument"
description: "Public class in Smoke.Graphics.Abstractions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MsdfFontAtlasLoader.cs)

```csharp
public sealed record MsdfAtlasJsonDocument : IEquatable<MsdfAtlasJsonDocument>
```

## Constructors

```csharp
public MsdfAtlasJsonDocument(MsdfAtlasHeaderJson? Atlas, MsdfGlyphJson[]? Glyphs)
```

## Properties

```csharp
public MsdfAtlasHeaderJson? Atlas { get; init; }
public MsdfGlyphJson[]? Glyphs { get; init; }
```

## Operators

```csharp
public static bool operator !=(MsdfAtlasJsonDocument? left, MsdfAtlasJsonDocument? right)
public static bool operator ==(MsdfAtlasJsonDocument? left, MsdfAtlasJsonDocument? right)
```

## Related types

[`MsdfAtlasHeaderJson`](/reference/smoke-graphics-abstractions/msdfatlasheaderjson/), [`MsdfGlyphJson`](/reference/smoke-graphics-abstractions/msdfglyphjson/)
