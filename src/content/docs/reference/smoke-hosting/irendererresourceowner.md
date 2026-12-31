---
title: "IRendererResourceOwner"
description: "Releases renderer-bound state even when the subsystem is disabled."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/IRendererResourceOwner.cs)

Releases renderer-bound state even when the subsystem is disabled. Must be idempotent.

```csharp
public interface IRendererResourceOwner
```

## Methods

```csharp
void ReleaseRendererResources()
```
