---
title: "UIGridLayout"
description: "Uniform cell grid layout with shared geometry for rendering and pointer hit-testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIRect.cs)

Uniform cell grid layout with shared geometry for rendering and pointer hit-testing.

```csharp
public readonly struct UIGridLayout
```

## Constructors

```csharp
public UIGridLayout(UIRect originBounds, int columns, int rows, float cellWidth, float cellHeight, float gapX = 0, float gapY = 0)
```

## Properties

```csharp
public float OriginX { get; }
public float OriginY { get; }
public int Columns { get; }
public int Rows { get; }
public float CellWidth { get; }
public float CellHeight { get; }
public float GapX { get; }
public float GapY { get; }
```

## Methods

```csharp
public UIRect Cell(int column, int row)
public bool TryHitTest(Vector2 point, out int column, out int row)
```

## Related types

[`UIRect`](/reference/smoke-ui/uirect/)
