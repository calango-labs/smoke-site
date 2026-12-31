---
title: "ScalarMath"
description: "Portable scalar helpers shared by gameplay, terrain and presentation code."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/ScalarMath.cs)

Portable scalar helpers shared by gameplay, terrain and presentation code.

```csharp
public static class ScalarMath
```

## Methods

### SmoothStep(float, float, float)

```csharp
public static float SmoothStep(float edge0, float edge1, float value)
```

Hermite interpolation from 0 at `edge0` to 1 at `edge1`, as GLSL's smoothstep.

### Approach(float, float, float)

```csharp
public static float Approach(float current, float target, float step)
```

Moves toward a target by at most the supplied step.
