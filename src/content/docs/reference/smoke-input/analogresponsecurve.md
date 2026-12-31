---
title: "AnalogResponseCurve"
description: "Configurable analog stick response curve supporting inner/outer deadzones, exponential/S-curve shaping, and sensitivity scaling with zero heap allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Input`](/reference/smoke-input/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Input/AnalogResponseCurve.cs)

Configurable analog stick response curve supporting inner/outer deadzones, exponential/S-curve shaping, and sensitivity scaling with zero heap allocations.

```csharp
public readonly struct AnalogResponseCurve : IEquatable<AnalogResponseCurve>
```

## Constructors

```csharp
public AnalogResponseCurve(float innerDeadzone, float outerDeadzone, float exponent, float sensitivityScale, AnalogCurvePreset preset = AnalogCurvePreset.Custom)
```

## Properties

```csharp
public float InnerDeadzone { get; }
public float OuterDeadzone { get; }
public float Exponent { get; }
public float SensitivityScale { get; }
public AnalogCurvePreset Preset { get; }
public static AnalogResponseCurve Linear { get; }
public static AnalogResponseCurve Precision { get; }
public static AnalogResponseCurve Aggressive { get; }
public static AnalogResponseCurve SCurve { get; }
```

## Methods

```csharp
public float EvaluateScalar(float raw)
public Vector2 EvaluateVector2(Vector2 raw)
```

## Operators

```csharp
public static bool operator !=(AnalogResponseCurve left, AnalogResponseCurve right)
public static bool operator ==(AnalogResponseCurve left, AnalogResponseCurve right)
```

## Related types

[`AnalogCurvePreset`](/reference/smoke-input/analogcurvepreset/)
