---
title: "ResidentSceneState"
description: "Lifecycle state of a slot inside a SceneResidencyController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/SceneResidencyController.cs)

Lifecycle state of a slot inside a [`SceneResidencyController`](/reference/smoke-hosting/sceneresidencycontroller/).

```csharp
public enum ResidentSceneState : byte
```

## Values

- `Empty = 0`
- `Preparing = 1`
- `Prepared = 2`
- `Active = 3`
- `Unloading = 4`
- `Faulted = 5`
