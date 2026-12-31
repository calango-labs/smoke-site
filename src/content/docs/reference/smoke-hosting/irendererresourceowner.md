---
title: "IRendererResourceOwner"
description: "Releases renderer-bound state even when the subsystem is disabled."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/IRendererResourceOwner.cs)

Releases renderer-bound state even when the subsystem is disabled. Must be idempotent.

```csharp
public interface IRendererResourceOwner
```

## Methods

```csharp
void ReleaseRendererResources()
```
