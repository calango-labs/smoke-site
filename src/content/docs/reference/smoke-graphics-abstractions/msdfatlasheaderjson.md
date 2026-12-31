---
title: "MsdfAtlasHeaderJson"
description: "Public class in Smoke.Graphics.Abstractions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MsdfFontAtlasLoader.cs)

```csharp
public sealed record MsdfAtlasHeaderJson : IEquatable<MsdfAtlasHeaderJson>
```

## Constructors

```csharp
public MsdfAtlasHeaderJson(string? Type, float DistanceRange, float Size, int Width, int Height, string? YOrigin)
```

## Properties

```csharp
public string? Type { get; init; }
public float DistanceRange { get; init; }
public float Size { get; init; }
public int Width { get; init; }
public int Height { get; init; }
public string? YOrigin { get; init; }
```

## Operators

```csharp
public static bool operator !=(MsdfAtlasHeaderJson? left, MsdfAtlasHeaderJson? right)
public static bool operator ==(MsdfAtlasHeaderJson? left, MsdfAtlasHeaderJson? right)
```
