---
title: "HeightfieldRoute"
description: "Follows a local route and rebuilds it from the current cell when its destination or obstacle revision changes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/HeightfieldRoute.cs)

Follows a local route and rebuilds it from the current cell when its destination or obstacle revision changes.

```csharp
public sealed class HeightfieldRoute
```

## Constructors

```csharp
public HeightfieldRoute()
```

## Properties

```csharp
public bool IsReachable { get; }
```

## Methods

```csharp
public bool Replan(NavigationCell start, NavigationCell goal, long revision, ReadOnlySpan<ulong> surfaces, ReadOnlySpan<ulong> blocked, ReadOnlySpan<byte> heights, HeightfieldScratch scratch)
public NavigationCell? NextWaypoint(Vector2 position, float arrivalRadius)
```

## Related types

[`HeightfieldScratch`](/reference/smoke-navigation/heightfieldscratch/), [`NavigationCell`](/reference/smoke-navigation/navigationcell/)
