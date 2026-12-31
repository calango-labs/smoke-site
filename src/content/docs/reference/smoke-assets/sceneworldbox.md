---
title: "SceneWorldBox"
description: "Public struct in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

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
