---
title: "ArgumentOutOfRangeExceptionExtensions"
description: "Argument validation for finite floating-point values, vectors, quaternions, and matrices."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Extensions`](/reference/smoke-extensions/), assembly `Smoke.Extensions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Extensions/ArgumentOutOfRangeExceptionExtensions.cs)

Argument validation for finite floating-point values, vectors, quaternions, and matrices.

```csharp
public static class ArgumentOutOfRangeExceptionExtensions
```

## Methods

### ThrowIfNotFinite(float, string?)

```csharp
public static void ThrowIfNotFinite(float value, string? paramName = null)
```

Rejects NaN and infinity.

### ThrowIfNotFinite(double, string?)

```csharp
public static void ThrowIfNotFinite(double value, string? paramName = null)
```

Rejects NaN and infinity.

### ThrowIfNotFinitePositive(float, string?)

```csharp
public static void ThrowIfNotFinitePositive(float value, string? paramName = null)
```

Requires a finite value greater than zero.

### ThrowIfNotFinitePositive(double, string?)

```csharp
public static void ThrowIfNotFinitePositive(double value, string? paramName = null)
```

Requires a finite value greater than zero.

### ThrowIfNotFiniteNonNegative(float, string?)

```csharp
public static void ThrowIfNotFiniteNonNegative(float value, string? paramName = null)
```

Requires a finite value greater than or equal to zero.

### ThrowIfNotFiniteNonNegative(double, string?)

```csharp
public static void ThrowIfNotFiniteNonNegative(double value, string? paramName = null)
```

Requires a finite value greater than or equal to zero.

### ThrowIfNotInRange(float, float, float, string?)

```csharp
public static void ThrowIfNotInRange(float value, float min, float max, string? paramName = null)
```

Requires a finite value in the inclusive interval bounded by finite min and max.

### ThrowIfNotInRange(double, double, double, string?)

```csharp
public static void ThrowIfNotInRange(double value, double min, double max, string? paramName = null)
```

Requires a finite value in the inclusive interval bounded by finite min and max.

### ThrowIfNotNormalized(float, string?)

```csharp
public static void ThrowIfNotNormalized(float value, string? paramName = null)
```

Rejects non-finite values and values outside the inclusive interval \[0, 1\].

### ThrowIfNotFinite(Vector2, string?)

```csharp
public static void ThrowIfNotFinite(Vector2 value, string? paramName = null)
```

Rejects vectors with NaN or infinite components.

### ThrowIfNotFinite(Vector3, string?)

```csharp
public static void ThrowIfNotFinite(Vector3 value, string? paramName = null)
```

Rejects vectors with NaN or infinite components.

### ThrowIfNotFinite(Vector4, string?)

```csharp
public static void ThrowIfNotFinite(Vector4 value, string? paramName = null)
```

Rejects vectors with NaN or infinite components.

### ThrowIfNotFinite(Quaternion, string?)

```csharp
public static void ThrowIfNotFinite(Quaternion value, string? paramName = null)
```

Rejects quaternions with NaN or infinite components.

### ThrowIfNotFinite(in Matrix4x4, string?)

```csharp
public static void ThrowIfNotFinite(in Matrix4x4 value, string? paramName = null)
```

Rejects matrices with NaN or infinite elements.

### ThrowIfAnyNotFinite(ReadOnlySpan&lt;Vector3>, string?)

```csharp
public static void ThrowIfAnyNotFinite(ReadOnlySpan<Vector3> values, string? paramName = null)
```

Rejects any span containing a vector with NaN or infinite components.

### ThrowIfNotFiniteNonZero(Vector3, float, string?)

```csharp
public static void ThrowIfNotFiniteNonZero(Vector3 value, float minLengthSquared = 1E-12, string? paramName = null)
```

Requires a finite vector whose squared length meets `minLengthSquared`.

### ThrowIfNotFiniteNonNegative(Vector3, string?)

```csharp
public static void ThrowIfNotFiniteNonNegative(Vector3 value, string? paramName = null)
```

Requires a vector whose components are finite and greater than or equal to zero.

### ThrowIfNotFinitePositive(Vector3, string?)

```csharp
public static void ThrowIfNotFinitePositive(Vector3 value, string? paramName = null)
```

Requires a vector whose components are finite and greater than zero.
