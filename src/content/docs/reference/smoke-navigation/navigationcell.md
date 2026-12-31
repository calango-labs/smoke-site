---
title: "NavigationCell"
description: "A walkable surface in a layered heightfield tile: the column (X, Y) and the surface's level in that column."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavigationGrid.cs)

A walkable surface in a layered heightfield tile: the column `(X, Y)` and the surface's level in that column. X grows east and Y grows north toward the neighboring regions. Level 0 is the lowest surface of the column and higher levels lie above it, such as a bridge deck over the ground below.

```csharp
public readonly struct NavigationCell : IEquatable<NavigationCell>
```

## Constructors

### NavigationCell(int, int, int)

```csharp
public NavigationCell(int X, int Y, int Level = 0)
```

A walkable surface in a layered heightfield tile: the column `(X, Y)` and the surface's level in that column. X grows east and Y grows north toward the neighboring regions. Level 0 is the lowest surface of the column and higher levels lie above it, such as a bridge deck over the ground below.

## Properties

```csharp
public int X { get; init; }
public int Y { get; init; }
public int Level { get; init; }
```

## Operators

```csharp
public static bool operator !=(NavigationCell left, NavigationCell right)
public static bool operator ==(NavigationCell left, NavigationCell right)
```
