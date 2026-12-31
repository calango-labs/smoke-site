---
title: "BlendSpace1D"
description: "Weights for entries placed along one parameter axis, such as clips placed by ground speed."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/BlendSpace1D.cs)

Weights for entries placed along one parameter axis, such as clips placed by ground speed.

```csharp
public sealed class BlendSpace1D
```

A parameter between two adjacent positions weights those two entries linearly and every other entry zero. A parameter at or outside the first or last position gives that entry the full weight. The weights are non-negative and sum to one, at most two are non-zero, and the evaluation allocates nothing.

## Constructors

### BlendSpace1D(ReadOnlySpan&lt;float>)

```csharp
public BlendSpace1D(ReadOnlySpan<float> positions)
```

- `positions`: Finite, strictly increasing positions, one per entry.

## Properties

```csharp
public int Count { get; }
public ReadOnlySpan<float> Positions { get; }
```

## Methods

### Evaluate(float, Span&lt;float>)

```csharp
public int Evaluate(float parameter, Span<float> weights)
```

Writes one weight per entry for `parameter`.

- Returns: The index of the lower of the two weighted entries (the only one when the parameter is clamped).
