---
title: "SceneWaterGrade"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

```csharp
public sealed record SceneWaterGrade : IEquatable<SceneWaterGrade>
```

## Constructors

```csharp
public SceneWaterGrade(SceneWaterFade X, SceneWaterFade Z, SceneWaterBand OrchardX, SceneWaterBand OrchardZ, float MaximumDepth, float BankBlend, SceneShoreBank? ShoreBank = null)
```

## Properties

```csharp
public SceneWaterFade X { get; init; }
public SceneWaterFade Z { get; init; }
public SceneWaterBand OrchardX { get; init; }
public SceneWaterBand OrchardZ { get; init; }
public float MaximumDepth { get; init; }
public float BankBlend { get; init; }
public SceneShoreBank? ShoreBank { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneWaterGrade? left, SceneWaterGrade? right)
public static bool operator ==(SceneWaterGrade? left, SceneWaterGrade? right)
```

## Related types

[`SceneShoreBank`](/reference/smoke-assets/sceneshorebank/), [`SceneWaterBand`](/reference/smoke-assets/scenewaterband/), [`SceneWaterFade`](/reference/smoke-assets/scenewaterfade/)
