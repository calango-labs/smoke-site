---
title: "KeyCurve"
description: "Cubic Hermite curves through keys timed in seconds."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/KeyCurve.cs)

Cubic Hermite curves through keys timed in seconds. Keys are values at strictly increasing times; between two keys the value follows a cubic that meets its neighbours with the same slope, so the curve and its velocity are continuous (C1) everywhere, and the curve rests (zero slope) at the first and last key. Before the first key and after the last the curve holds its end value. Every call is allocation-free, which lets motion code time each body part on its own keys, so parts start and stop at different moments and overlap instead of sharing one easing.

```csharp
public static class KeyCurve
```

## Methods

### Sample(ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, float, KeyTangents)

```csharp
public static float Sample(ReadOnlySpan<float> times, ReadOnlySpan<float> values, float time, KeyTangents tangents = KeyTangents.Monotone)
```

The value of a scalar curve through `values` at `times`, at `time`.

### Evaluate(ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, float, KeyTangents, out float, out float)

```csharp
public static void Evaluate(ReadOnlySpan<float> times, ReadOnlySpan<float> values, float time, KeyTangents tangents, out float value, out float velocity)
```

The value and velocity (per second) of a scalar curve.

### Sample(ReadOnlySpan&lt;float>, ReadOnlySpan&lt;Vector3>, float, KeyTangents)

```csharp
public static Vector3 Sample(ReadOnlySpan<float> times, ReadOnlySpan<Vector3> values, float time, KeyTangents tangents = KeyTangents.Cardinal)
```

The value of a vector curve; each component follows its own scalar curve.

### Evaluate(ReadOnlySpan&lt;float>, ReadOnlySpan&lt;Vector3>, float, KeyTangents, out Vector3, out Vector3)

```csharp
public static void Evaluate(ReadOnlySpan<float> times, ReadOnlySpan<Vector3> values, float time, KeyTangents tangents, out Vector3 value, out Vector3 velocity)
```

The position and velocity (per second) of a vector curve.

## Related types

[`KeyTangents`](/reference/smoke-animation/keytangents/)
