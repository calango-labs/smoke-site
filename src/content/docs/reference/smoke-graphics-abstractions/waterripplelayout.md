---
title: "WaterRippleLayout"
description: "Layout of the water ripple map: a square window of cells, row by row along +Z, that holds how far bodies in the water have moved its surface."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/WaterRippleLayout.cs)

Layout of the water ripple map: a square window of cells, row by row along +Z, that holds how far bodies in the water have moved its surface. Each cell packs the height in metres (low half) and the foam cover from 0 to 1 (high half) as `Half`.

```csharp
public static class WaterRippleLayout
```

## Fields

```csharp
public const int Resolution = 192
public const float CellSize = 0.125
public const int CellCount = 36864
```

## Methods

```csharp
public static uint Pack(float height, float foam)
```
