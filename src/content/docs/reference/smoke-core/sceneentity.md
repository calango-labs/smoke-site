---
title: "SceneEntity"
description: "Public struct in Smoke.Core."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](/source/src/Smoke.Core/Scene.cs)

```csharp
public readonly struct SceneEntity : IEquatable<SceneEntity>
```

## Constructors

```csharp
public SceneEntity(string Name, int? ParentIndex, Matrix4x4 LocalTransform)
```

## Properties

```csharp
public string Name { get; init; }
public int? ParentIndex { get; init; }
public Matrix4x4 LocalTransform { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneEntity left, SceneEntity right)
public static bool operator ==(SceneEntity left, SceneEntity right)
```
