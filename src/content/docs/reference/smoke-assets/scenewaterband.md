---
title: "SceneWaterBand"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

```csharp
public sealed record SceneWaterBand : IEquatable<SceneWaterBand>
```

## Constructors

```csharp
public SceneWaterBand(float Start, float End)
```

## Properties

```csharp
public float Start { get; init; }
public float End { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneWaterBand? left, SceneWaterBand? right)
public static bool operator ==(SceneWaterBand? left, SceneWaterBand? right)
```
