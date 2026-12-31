---
title: "HeightfieldDda"
description: "Grid-column 3D DDA traversal shared by heightfield line-of-sight and surface steering queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/HeightfieldDda.cs)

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
