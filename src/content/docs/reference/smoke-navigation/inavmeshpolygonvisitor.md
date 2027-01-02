---
title: "INavMeshPolygonVisitor"
description: "Receives the walkable polygons of a NavMeshWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/NavMeshWorld.Polygons.cs)

Receives the walkable polygons of a [`NavMeshWorld`](/reference/smoke-navigation/navmeshworld/).

```csharp
public interface INavMeshPolygonVisitor
```

## Methods

### Polygon(ReadOnlySpan&lt;Vector3>, NavMeshArea, uint)

```csharp
void Polygon(ReadOnlySpan<Vector3> vertices, NavMeshArea area, uint borders)
```

A convex polygon. `vertices` is valid only during the call.

- `vertices`: World positions in order around the polygon.
- `area`: The surface.
- `borders`: Bit i is set when nothing walkable lies beyond the edge from vertex i to the next one.

## Related types

[`NavMeshArea`](/reference/smoke-navigation/navmesharea/)
