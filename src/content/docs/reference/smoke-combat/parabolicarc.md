---
title: "ParabolicArc"
description: "Samples a gameplay trajectory under constant vertical acceleration."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ParabolicArc.cs)

Samples a gameplay trajectory under constant vertical acceleration.

```csharp
public static class ParabolicArc
```

## Methods

### Sample(Vector3, Vector3, float, float)

```csharp
public static Vector3 Sample(Vector3 throwOrigin, Vector3 initialVelocity, float timeSeconds, float gravity)
```

Evaluates the exact closed-form parabolic position at flight time `timeSeconds`.

### TimeToHeight(float, float, float, float)

```csharp
public static float TimeToHeight(float originY, float verticalVelocity, float groundY, float gravity)
```

Solves the exact quadratic flight time until the projectile descends to `groundY` (`y0 + vy·t - 0.5·g·t² = groundY`).
