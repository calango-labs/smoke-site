---
title: "TerrainGridIndices"
description: "Writes a regular surface grid with upward-facing triangles and a consistent cell diagonal."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/TerrainGridIndices.cs)

Writes a regular surface grid with upward-facing triangles and a consistent cell diagonal.

```csharp
public static class TerrainGridIndices
```

## Methods

```csharp
public static int Write(Span<uint> indices, int cellsX, int cellsZ)
```
