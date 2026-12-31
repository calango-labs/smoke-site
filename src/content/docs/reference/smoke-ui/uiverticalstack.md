---
title: "UIVerticalStack"
description: "Zero-allocation vertical layout cursor that slices rows sequentially from a parent UIRect."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIRect.cs)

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
