---
title: "ScreenSizeCullingPolicy"
description: "Screen-space projected pixel-diameter culling and optional soft dither fade margin for visible instances."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ScreenSizeCulling.cs)

Screen-space projected pixel-diameter culling and optional soft dither fade margin for visible instances.

```csharp
public readonly struct ScreenSizeCullingPolicy : IEquatable<ScreenSizeCullingPolicy>
```

## Constructors

### ScreenSizeCullingPolicy(float, float)

```csharp
public ScreenSizeCullingPolicy(float MinimumPixelDiameter = 0, float FadeMarginPixels = 0)
```

Screen-space projected pixel-diameter culling and optional soft dither fade margin for visible instances.

## Properties

```csharp
public float MinimumPixelDiameter { get; init; }
public float FadeMarginPixels { get; init; }
public static ScreenSizeCullingPolicy Disabled { get; }
public static ScreenSizeCullingPolicy Default { get; }
public bool IsEnabled { get; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(ScreenSizeCullingPolicy left, ScreenSizeCullingPolicy right)
public static bool operator ==(ScreenSizeCullingPolicy left, ScreenSizeCullingPolicy right)
```
