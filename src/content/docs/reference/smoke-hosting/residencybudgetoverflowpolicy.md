---
title: "ResidencyBudgetOverflowPolicy"
description: "Policy applied by SceneResidencyController.Replace when keeping source and target resident simultaneously would exceed batch capacity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/SceneResidencyController.cs)

Policy applied by [`SceneResidencyController.Replace`](/reference/smoke-hosting/sceneresidencycontroller/) when keeping source and target resident simultaneously would exceed batch capacity.

```csharp
public enum ResidencyBudgetOverflowPolicy : byte
```

## Values

- `Reject = 0`: Reject the transition before modifying the active source scene.
- `EvictSourceFirst = 1`: Unload the source scene before committing the target scene (explicit low-memory transition).
