---
title: "HeightfieldDda.IColumnVisitor"
description: "Receives each grid column a traversal visits, as a struct so the walk binds to it without boxing or capturing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/HeightfieldDda.cs)

Receives each grid column a traversal visits, as a struct so the walk binds to it without boxing or capturing.

```csharp
public interface HeightfieldDda.IColumnVisitor
```

## Methods

### Visit(int, int, float, float)

```csharp
bool Visit(int x, int z, float minY, float maxY)
```

Handles one column and the vertical span of the segment inside it; return `false` to stop the walk.
