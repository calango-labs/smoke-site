---
title: "IOverlayActivation<TCommands>"
description: "Provides the activation rules of an overlay for a semantic command frame."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/OverlayActivation.cs)

Provides the activation rules of an overlay for a semantic command frame.

```csharp
public interface IOverlayActivation<TCommands>
```

## Properties

```csharp
bool CapturesGlobalCommands { get; }
```

## Methods

```csharp
bool WantsOpen(in TCommands commands)
bool WantsClose(in TCommands commands)
```
