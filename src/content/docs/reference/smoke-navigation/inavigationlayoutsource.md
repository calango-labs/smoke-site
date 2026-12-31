---
title: "INavigationLayoutSource"
description: "Supplies the layered heightfield of every region of a NavigationGrid, such as a procedural generator or an authored tile set."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/INavigationLayoutSource.cs)

Supplies the layered heightfield of every region of a [`NavigationGrid`](/reference/smoke-navigation/navigationgrid/), such as a procedural generator or an authored tile set. [`TiledNavigation.Bake`](/reference/smoke-navigation/tilednavigation/) reads it once per region.

```csharp
public interface INavigationLayoutSource
```

A layout must be deterministic: equal arguments fill equal masks and heights, because streamed tiles are matched against the baked graph by checksum. The tile border is closed except for doors, and both tiles that share a boundary have walkable facing surfaces within [`HeightfieldLayout.MaxStep`](/reference/smoke-navigation/heightfieldlayout/) units at every door.

## Properties

### LayoutKind

```csharp
int LayoutKind { get; }
```

An application-defined identifier of the layout family this source generates. Tiles and baked graphs carry it so a streamed tile of another family is rejected.

## Methods

### GenerateLayout(NavigationGrid, int, Span&lt;ulong>, Span&lt;byte>)

```csharp
void GenerateLayout(NavigationGrid grid, int regionId, Span<ulong> walkable, Span<byte> heights)
```

Fills the walkable surfaces and heights of one region, indexed by [`HeightfieldLayout.Index`](/reference/smoke-navigation/heightfieldlayout/). Both spans have the length of a full tile and start cleared.

Surfaces must fill each column from level 0 upward with at least [`HeightfieldLayout.Clearance`](/reference/smoke-navigation/heightfieldlayout/) units between them, and unused surfaces must have height zero.

### GetLandmark(int)

```csharp
NavigationCell GetLandmark(int regionId)
```

A walkable cell of the region's layout that becomes its first graph node.

## Related types

[`NavigationCell`](/reference/smoke-navigation/navigationcell/), [`NavigationGrid`](/reference/smoke-navigation/navigationgrid/)
