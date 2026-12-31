---
title: "SceneShoreBank"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

```csharp
public sealed record SceneShoreBank : IEquatable<SceneShoreBank>
```

## Constructors

```csharp
public SceneShoreBank(float InnerWidth, float CrestWidth, float OuterWidth, float Freeboard, float ToeDepth)
```

## Properties

```csharp
public float InnerWidth { get; init; }
public float CrestWidth { get; init; }
public float OuterWidth { get; init; }
public float Freeboard { get; init; }
public float ToeDepth { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneShoreBank? left, SceneShoreBank? right)
public static bool operator ==(SceneShoreBank? left, SceneShoreBank? right)
```
