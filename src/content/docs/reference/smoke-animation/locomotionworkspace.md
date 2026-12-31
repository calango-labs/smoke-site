---
title: "LocomotionWorkspace"
description: "Reusable per-thread scratch storage for thread-safe LocomotionBlend evaluation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocomotionBlend.cs)

Reusable per-thread scratch storage for thread-safe [`LocomotionBlend`](/reference/smoke-animation/locomotionblend/) evaluation.

```csharp
public sealed class LocomotionWorkspace
```

## Constructors

```csharp
public LocomotionWorkspace(int jointCount)
```

## Properties

```csharp
public int JointCount { get; }
```
