---
title: "ResidentSceneHandle"
description: "Generational handle identifying one resident scene slot owned by a SceneResidencyController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/SceneResidencyController.cs)

Generational handle identifying one resident scene slot owned by a [`SceneResidencyController`](/reference/smoke-hosting/sceneresidencycontroller/).

```csharp
public readonly struct ResidentSceneHandle : IEquatable<ResidentSceneHandle>
```

## Properties

```csharp
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator ==(ResidentSceneHandle left, ResidentSceneHandle right)
public static bool operator !=(ResidentSceneHandle left, ResidentSceneHandle right)
```
