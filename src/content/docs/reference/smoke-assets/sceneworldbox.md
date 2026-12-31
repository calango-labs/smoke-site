---
title: "SceneWorldBox"
description: "Public struct in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/SceneDocument.cs)

```csharp
public readonly struct SceneWorldBox : IEquatable<SceneWorldBox>
```

## Constructors

```csharp
public SceneWorldBox(Vector3 Center, Vector3 Size, Quaternion Orientation)
```

## Properties

```csharp
public Vector3 Center { get; init; }
public Vector3 Size { get; init; }
public Quaternion Orientation { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneWorldBox left, SceneWorldBox right)
public static bool operator ==(SceneWorldBox left, SceneWorldBox right)
```
