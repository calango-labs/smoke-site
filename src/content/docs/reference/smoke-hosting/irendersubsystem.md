---
title: "IRenderSubsystem"
description: "Optional rendering hook implemented by GameSubsystem instances that participate in GameHost.RenderFrame in deterministic GameSubsystem.ExecutionOrder."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameSubsystem.cs)

Optional rendering hook implemented by [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/) instances that participate in [`GameHost.RenderFrame`](/reference/smoke-hosting/gamehost/) in deterministic [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

```csharp
public interface IRenderSubsystem
```

## Methods

```csharp
void OnRender(in RenderStepContext context)
```

## Related types

[`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/)
