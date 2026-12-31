---
title: "HeightfieldDda"
description: "Grid-column 3D DDA traversal shared by heightfield line-of-sight and surface steering queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/HeightfieldDda.cs)

Grid-column 3D DDA traversal shared by heightfield line-of-sight and surface steering queries.

```csharp
public static class HeightfieldDda
```

## Methods

### Column(float)

```csharp
public static int Column(float value)
```

Converts a cell-center coordinate into its integer grid column.

### Traverse&lt;TVisitor>(Vector3, Vector3, ref TVisitor)

```csharp
public static bool Traverse<TVisitor>(Vector3 start, Vector3 end, ref TVisitor visitor) where TVisitor : struct, HeightfieldDda.IColumnVisitor
```

Walks every grid column intersected by the segment from `start` to `end`. Returns `true` if `visitor` returns true for every visited column and corner.
