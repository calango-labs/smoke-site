---
title: "MsdfAtlasJsonDocument"
description: "Public class in Smoke.Graphics.Abstractions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MsdfFontAtlasLoader.cs)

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
