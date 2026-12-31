---
title: "MsdfBoundsJson"
description: "Public class in Smoke.Graphics.Abstractions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MsdfFontAtlasLoader.cs)

```csharp
public sealed record MsdfBoundsJson : IEquatable<MsdfBoundsJson>
```

## Constructors

```csharp
public MsdfBoundsJson(float Left, float Bottom, float Right, float Top)
```

## Properties

```csharp
public float Left { get; init; }
public float Bottom { get; init; }
public float Right { get; init; }
public float Top { get; init; }
```

## Operators

```csharp
public static bool operator !=(MsdfBoundsJson? left, MsdfBoundsJson? right)
public static bool operator ==(MsdfBoundsJson? left, MsdfBoundsJson? right)
```
