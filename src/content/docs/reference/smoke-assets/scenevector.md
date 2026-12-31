---
title: "SceneVector"
description: "Public struct in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/SceneDocument.cs)

```csharp
public readonly struct SceneVector : IEquatable<SceneVector>
```

## Constructors

```csharp
public SceneVector(float X, float Y, float Z)
```

## Properties

```csharp
public float X { get; init; }
public float Y { get; init; }
public float Z { get; init; }
```

## Operators

```csharp
public static implicit operator SceneVector(Vector3 v)
public static implicit operator Vector3(SceneVector v)
public static bool operator !=(SceneVector left, SceneVector right)
public static bool operator ==(SceneVector left, SceneVector right)
```
