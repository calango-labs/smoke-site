---
title: "NavigationObstacle"
description: "A canonical blocked surface, such as a barrier, that gameplay placed in a region."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/TiledNavigation.cs)

A canonical blocked surface, such as a barrier, that gameplay placed in a region. The cell's level selects the surface.

```csharp
public readonly struct NavigationObstacle : IEquatable<NavigationObstacle>
```

## Constructors

### NavigationObstacle(int, NavigationCell)

```csharp
public NavigationObstacle(int RegionId, NavigationCell Cell)
```

A canonical blocked surface, such as a barrier, that gameplay placed in a region. The cell's level selects the surface.

## Properties

```csharp
public int RegionId { get; init; }
public NavigationCell Cell { get; init; }
```

## Operators

```csharp
public static bool operator !=(NavigationObstacle left, NavigationObstacle right)
public static bool operator ==(NavigationObstacle left, NavigationObstacle right)
```

## Related types

[`NavigationCell`](/reference/smoke-navigation/navigationcell/)
