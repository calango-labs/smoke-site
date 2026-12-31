---
title: "PhysicsWorld.PhysicsStepController"
description: "Owns the right to integrate a borrowed world, without owning the world itself."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CharacterRecoverySpace.cs)

Owns the right to integrate a borrowed world, without owning the world itself.

```csharp
public sealed class PhysicsWorld.PhysicsStepController : IDisposable
```

## Methods

### Step(float)

```csharp
public void Step(float deltaSeconds)
```

Advances the borrowed world by one step. Throws after this controller releases control.

Signatures without a description:

```csharp
public void Dispose()
```
