---
title: "SceneWaterFade"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/SceneDocument.cs)

```csharp
public sealed record SceneWaterFade : IEquatable<SceneWaterFade>
```

## Constructors

```csharp
public SceneWaterFade(float OuterMinimum, float InnerMinimum, float InnerMaximum, float OuterMaximum)
```

## Properties

```csharp
public float OuterMinimum { get; init; }
public float InnerMinimum { get; init; }
public float InnerMaximum { get; init; }
public float OuterMaximum { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneWaterFade? left, SceneWaterFade? right)
public static bool operator ==(SceneWaterFade? left, SceneWaterFade? right)
```
