---
title: "NavigationNode"
description: "A baked route node: a region landmark or a walkable surface on a shared region boundary."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/TiledNavigation.cs)

A baked route node: a region landmark or a walkable surface on a shared region boundary.

```csharp
public readonly struct NavigationNode : IEquatable<NavigationNode>
```

## Constructors

### NavigationNode(int, NavigationCell)

```csharp
public NavigationNode(int RegionId, NavigationCell Cell)
```

A baked route node: a region landmark or a walkable surface on a shared region boundary.

## Properties

```csharp
public int RegionId { get; init; }
public NavigationCell Cell { get; init; }
```

## Operators

```csharp
public static bool operator !=(NavigationNode left, NavigationNode right)
public static bool operator ==(NavigationNode left, NavigationNode right)
```

## Related types

[`NavigationCell`](/reference/smoke-navigation/navigationcell/)
