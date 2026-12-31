---
title: "BoxSweepHit"
description: "The first blocking contact along a box sweep."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/BoxSweepHit.cs)

The first blocking contact along a box sweep.

```csharp
public readonly struct BoxSweepHit : IEquatable<BoxSweepHit>
```

## Constructors

### BoxSweepHit(float, Vector3, bool)

```csharp
public BoxSweepHit(float Fraction, Vector3 Normal, bool StartsOverlapping)
```

The first blocking contact along a box sweep.

- `Fraction`: The portion of the requested displacement traveled, from zero to one.
- `Normal`: The obstacle's outward unit face normal, or zero for an initial overlap.
- `StartsOverlapping`: Whether the box interiors already overlap before the sweep.

## Properties

### Fraction

```csharp
public float Fraction { get; init; }
```

The portion of the requested displacement traveled, from zero to one.

### Normal

```csharp
public Vector3 Normal { get; init; }
```

The obstacle's outward unit face normal, or zero for an initial overlap.

### StartsOverlapping

```csharp
public bool StartsOverlapping { get; init; }
```

Whether the box interiors already overlap before the sweep.

## Operators

```csharp
public static bool operator !=(BoxSweepHit left, BoxSweepHit right)
public static bool operator ==(BoxSweepHit left, BoxSweepHit right)
```
