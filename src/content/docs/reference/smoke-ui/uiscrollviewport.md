---
title: "UIScrollViewport"
description: "Zero-allocation vertical scroll viewport state with clamped offsets, item visibility scrolling, and scrollbar thumb geometry computation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIScrollViewport.cs)

Zero-allocation vertical scroll viewport state with clamped offsets, item visibility scrolling, and scrollbar thumb geometry computation.

```csharp
public struct UIScrollViewport
```

## Properties

```csharp
public readonly float ViewportHeight { get; }
public readonly float ContentHeight { get; }
public readonly float ScrollOffset { get; }
public readonly float MaxScrollOffset { get; }
public readonly bool CanScroll { get; }
public readonly float NormalizedScroll { get; }
```

## Methods

### EnsureVisible(float, float)

```csharp
public void EnsureVisible(float itemTop, float itemHeight)
```

Adjusts [`UIScrollViewport.ScrollOffset`](/reference/smoke-ui/uiscrollviewport/) by the minimum amount needed so \[itemTop, itemTop + itemHeight\] is visible.

### ComputeScrollbarThumb(UIRect, float)

```csharp
public readonly UIRect ComputeScrollbarThumb(UIRect trackRect, float minThumbHeight = 20)
```

Computes the proportional scrollbar thumb rectangle inside `trackRect`.

Signatures without a description:

```csharp
public void Configure(float viewportHeight, float contentHeight)
public void ScrollBy(float delta)
public void ScrollTo(float offset)
```

## Related types

[`UIRect`](/reference/smoke-ui/uirect/)
