---
title: "SceneWaterLobe"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/SceneDocument.cs)

```csharp
public sealed record SceneWaterLobe : IEquatable<SceneWaterLobe>
```

## Constructors

```csharp
public SceneWaterLobe(float X, float Z, float RadiusX, float RadiusZ)
```

## Properties

```csharp
public float X { get; init; }
public float Z { get; init; }
public float RadiusX { get; init; }
public float RadiusZ { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneWaterLobe? left, SceneWaterLobe? right)
public static bool operator ==(SceneWaterLobe? left, SceneWaterLobe? right)
```
