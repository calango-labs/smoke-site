---
title: "SceneWaterBasin"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

```csharp
public sealed record SceneWaterBasin : IEquatable<SceneWaterBasin>
```

## Constructors

```csharp
public SceneWaterBasin(SceneVector Minimum, SceneVector Maximum, SceneWaterLobe[] Lobes, SceneWaterGrade Grade)
```

## Properties

```csharp
public SceneVector Minimum { get; init; }
public SceneVector Maximum { get; init; }
public SceneWaterLobe[] Lobes { get; init; }
public SceneWaterGrade Grade { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneWaterBasin? left, SceneWaterBasin? right)
public static bool operator ==(SceneWaterBasin? left, SceneWaterBasin? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/), [`SceneWaterGrade`](/reference/smoke-assets/scenewatergrade/), [`SceneWaterLobe`](/reference/smoke-assets/scenewaterlobe/)
