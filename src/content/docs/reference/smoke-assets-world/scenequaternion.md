---
title: "SceneQuaternion"
description: "Serializable quaternion for cooked world documents."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/World/CookedWorldDocuments.cs)

Serializable quaternion for cooked world documents.

```csharp
public readonly struct SceneQuaternion : IEquatable<SceneQuaternion>
```

## Constructors

### SceneQuaternion(float, float, float, float)

```csharp
public SceneQuaternion(float X, float Y, float Z, float W)
```

Serializable quaternion for cooked world documents.

## Properties

```csharp
public float X { get; init; }
public float Y { get; init; }
public float Z { get; init; }
public float W { get; init; }
public static SceneQuaternion Identity { get; }
public Quaternion Value { get; }
```

## Methods

```csharp
public static SceneQuaternion From(Quaternion q)
```

## Operators

```csharp
public static bool operator !=(SceneQuaternion left, SceneQuaternion right)
public static bool operator ==(SceneQuaternion left, SceneQuaternion right)
```
