---
title: "UIVerticalStack"
description: "Zero-allocation vertical layout cursor that slices rows sequentially from a parent UIRect."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIRect.cs)

Zero-allocation vertical layout cursor that slices rows sequentially from a parent [`UIRect`](/reference/smoke-ui/uirect/).

```csharp
public ref struct UIVerticalStack
```

## Constructors

```csharp
public UIVerticalStack(UIRect bounds, float defaultGap = 0)
```

## Properties

```csharp
public readonly UIRect Remaining { get; }
```

## Methods

```csharp
public UIRect Next(float height, float? gap = null)
public void Space(float height)
```

## Related types

[`UIRect`](/reference/smoke-ui/uirect/)
