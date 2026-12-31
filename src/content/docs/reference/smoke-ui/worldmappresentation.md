---
title: "WorldMapPresentation"
description: "Public struct in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/WorldMapNavigation.cs)

```csharp
public readonly struct WorldMapPresentation : IEquatable<WorldMapPresentation>
```

## Constructors

```csharp
public WorldMapPresentation(Vector2 Center, Vector2 Cursor, Vector2? Marker, int ZoomLevel)
```

## Properties

```csharp
public Vector2 Center { get; init; }
public Vector2 Cursor { get; init; }
public Vector2? Marker { get; init; }
public int ZoomLevel { get; init; }
```

## Operators

```csharp
public static bool operator !=(WorldMapPresentation left, WorldMapPresentation right)
public static bool operator ==(WorldMapPresentation left, WorldMapPresentation right)
```
