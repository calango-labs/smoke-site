---
title: "SpringDamper"
description: "Unconditionally stable, zero-allocation analytical solver for the damped harmonic oscillator (x'' + 2ζω_n x' + ω_n² (x - target) = 0), supporting underdamped, critically damped, and overdamped regimes for arbitrary positive time steps."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/SpringDamper.cs)

Unconditionally stable, zero-allocation analytical solver for the damped harmonic oscillator (`x'' + 2ζω_n x' + ω_n² (x - target) = 0`), supporting underdamped, critically damped, and overdamped regimes for arbitrary positive time steps.

```csharp
public static class SpringDamper
```

## Methods

### Step(ref float, ref float, float, float, float, float)

```csharp
public static void Step(ref float value, ref float velocity, float target, float stiffness, float damping, float dt)
```

Steps a scalar spring defined by stiffness `k` and damping `c`.

### Step(ref Vector2, ref Vector2, Vector2, float, float, float)

```csharp
public static void Step(ref Vector2 value, ref Vector2 velocity, Vector2 target, float stiffness, float damping, float dt)
```

Steps a 2D vector spring defined by stiffness `k` and damping `c`.

### Step(ref Vector3, ref Vector3, Vector3, float, float, float)

```csharp
public static void Step(ref Vector3 value, ref Vector3 velocity, Vector3 target, float stiffness, float damping, float dt)
```

Steps a 3D vector spring defined by stiffness `k` and damping `c`.

### StepDampingRatio(ref float, ref float, float, float, float, float)

```csharp
public static void StepDampingRatio(ref float value, ref float velocity, float target, float angularFrequency, float dampingRatio, float dt)
```

Steps a scalar spring defined by angular frequency `angularFrequency` and `dampingRatio`.

### StepDampingRatio(ref Vector3, ref Vector3, Vector3, float, float, float)

```csharp
public static void StepDampingRatio(ref Vector3 value, ref Vector3 velocity, Vector3 target, float angularFrequency, float dampingRatio, float dt)
```

Steps a 3D vector spring defined by angular frequency and damping ratio.

### StepCriticallyDamped(ref float, ref float, float, float, float)

```csharp
public static void StepCriticallyDamped(ref float value, ref float velocity, float target, float smoothTimeSeconds, float dt)
```

Critically damped scalar smoothing with approximate convergence time `smoothTimeSeconds`. Zero overshoot and unconditionally stable for any positive `dt`.

### StepCriticallyDamped(ref Vector3, ref Vector3, Vector3, float, float)

```csharp
public static void StepCriticallyDamped(ref Vector3 value, ref Vector3 velocity, Vector3 target, float smoothTimeSeconds, float dt)
```

Critically damped 3D vector smoothing with zero overshoot.

### StepAngleCriticallyDamped(ref float, ref float, float, float, float)

```csharp
public static void StepAngleCriticallyDamped(ref float angleRadians, ref float angularVelocity, float targetAngleRadians, float smoothTimeSeconds, float dt)
```

Critically damped angular smoothing along the shortest arc in radians.
