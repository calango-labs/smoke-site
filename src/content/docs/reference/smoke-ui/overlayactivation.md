---
title: "OverlayActivation"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/OverlayActivation.cs)

```csharp
public static class OverlayActivation
```

## Methods

```csharp
public static TOverlay? Find<TOverlay, TCommands>(ReadOnlySpan<TOverlay> overlays, in TCommands commands, bool capturesGlobalCommands) where TOverlay : class, IOverlayActivation<TCommands>
```
