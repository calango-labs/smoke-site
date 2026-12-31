---
title: "IPhysicsStepMode<TFrame, TState>"
description: "Supplies gameplay work on both sides of a shared physics step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/IPhysicsStepMode.cs)

Supplies gameplay work on both sides of a shared physics step.

```csharp
public interface IPhysicsStepMode<TFrame, TState> where TFrame : allows ref struct
```

## Methods

```csharp
TState BeforePhysics(in TFrame frame)
void AfterPhysics(in TFrame frame, TState stepped)
```
