---
title: "NavMeshObstacleId"
description: "Opaque handle for a dynamic obstacle registered in a tiled NavMeshWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshArea.cs)

Opaque handle for a dynamic obstacle registered in a tiled [`NavMeshWorld`](/reference/smoke-navigation/navmeshworld/).

```csharp
public readonly struct NavMeshObstacleId : IEquatable<NavMeshObstacleId>
```

## Constructors

### NavMeshObstacleId(long)

```csharp
public NavMeshObstacleId(long Value)
```

Opaque handle for a dynamic obstacle registered in a tiled [`NavMeshWorld`](/reference/smoke-navigation/navmeshworld/).

## Properties

```csharp
public long Value { get; init; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(NavMeshObstacleId left, NavMeshObstacleId right)
public static bool operator ==(NavMeshObstacleId left, NavMeshObstacleId right)
```
