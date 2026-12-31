---
title: "OverlayActivation"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/OverlayActivation.cs)

```csharp
public static class OverlayActivation
```

## Methods

```csharp
public static TOverlay? Find<TOverlay, TCommands>(ReadOnlySpan<TOverlay> overlays, in TCommands commands, bool capturesGlobalCommands) where TOverlay : class, IOverlayActivation<TCommands>
```
