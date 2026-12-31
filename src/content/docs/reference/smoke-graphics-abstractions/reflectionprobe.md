---
title: "ReflectionProbe"
description: "Local reflection probe with parallax box projection inside an axis-aligned world-space volume."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ReflectionProbe.cs)

Local reflection probe with parallax box projection inside an axis-aligned world-space volume.

```csharp
public readonly struct ReflectionProbe : IEquatable<ReflectionProbe>
```

## Constructors

### ReflectionProbe(Vector3, Vector3, Vector3, Vector3, float, float)

```csharp
public ReflectionProbe(Vector3 Position, Vector3 BoxMin, Vector3 BoxMax, Vector3 Tint, float Intensity, float BlendDistance)
```

Local reflection probe with parallax box projection inside an axis-aligned world-space volume.

## Fields

```csharp
public const int MaxProbes = 16
```

## Properties

```csharp
public Vector3 Position { get; init; }
public Vector3 BoxMin { get; init; }
public Vector3 BoxMax { get; init; }
public Vector3 Tint { get; init; }
public float Intensity { get; init; }
public float BlendDistance { get; init; }
```

## Methods

### ProjectBoxDirection(Vector3, Vector3, Vector3, Vector3, Vector3)

```csharp
public static Vector3 ProjectBoxDirection(Vector3 worldPosition, Vector3 reflectionDirection, Vector3 probePosition, Vector3 boxMin, Vector3 boxMax)
```

Computes the box-parallax corrected reflection vector from a world-space surface position to this probe's bounding volume, for localized interior/alley cubemap sampling.

### ComputeBoxWeight(Vector3, Vector3, Vector3, float)

```csharp
public static float ComputeBoxWeight(Vector3 worldPosition, Vector3 boxMin, Vector3 boxMax, float blendDistance)
```

Evaluates smooth probe influence weight in \[0, 1\] inside \[boxMin, boxMax\], fading linearly over `blendDistance`.

Signatures without a description:

```csharp
public static ReflectionProbe CreateValidated(Vector3 position, Vector3 boxMin, Vector3 boxMax, Vector3 tint, float intensity = 1, float blendDistance = 2)
```

## Operators

```csharp
public static bool operator !=(ReflectionProbe left, ReflectionProbe right)
public static bool operator ==(ReflectionProbe left, ReflectionProbe right)
```
