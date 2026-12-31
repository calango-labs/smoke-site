---
title: "SceneWaterFade"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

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
