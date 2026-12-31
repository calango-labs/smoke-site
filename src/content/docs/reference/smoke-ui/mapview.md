---
title: "MapView"
description: "Public struct in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/WorldMapNavigation.cs)

```csharp
public readonly struct MapView : IEquatable<MapView>
```

## Constructors

```csharp
public MapView(Vector2 Min, Vector2 Max, Vector2 Center, float PixelsPerMeter)
```

## Properties

```csharp
public Vector2 Min { get; init; }
public Vector2 Max { get; init; }
public Vector2 Center { get; init; }
public float PixelsPerMeter { get; init; }
public Vector2 ScreenCenter { get; }
public Vector2 WorldSpan { get; }
```

## Methods

```csharp
public Vector2 Project(Vector2 worldPosition)
public Vector2 Unproject(Vector2 screenPosition)
public Vector4 ImageUv(Vector2 worldSize)
public bool Contains(Vector2 point, float margin)
```

## Operators

```csharp
public static bool operator !=(MapView left, MapView right)
public static bool operator ==(MapView left, MapView right)
```
