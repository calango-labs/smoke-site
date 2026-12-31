---
title: "UIVirtualSpace"
description: "Helpers for the HUD's normalized virtual 1080-pixel-tall layout space, scaled uniformly to the swapchain."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/IHudWidget.cs)

Helpers for the HUD's normalized virtual 1080-pixel-tall layout space, scaled uniformly to the swapchain.

```csharp
public static class UIVirtualSpace
```

## Fields

```csharp
public const float VirtualHeight = 1080
```

## Methods

```csharp
public static uint GetVirtualWidth(uint width, uint height)
public static float GetVirtualScale(uint height)
```
