---
title: "Crossfade"
description: "A timed transition from one pose or blend target to another."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/Crossfade.cs)

A timed transition from one pose or blend target to another.

```csharp
public struct Crossfade : IEquatable<Crossfade>
```

[`Crossfade.Weight`](/reference/smoke-animation/crossfade/) is the target's blend weight: 0 when the crossfade starts, 1 once [`Crossfade.Duration`](/reference/smoke-animation/crossfade/) has elapsed, and non-decreasing in between. It follows smoothstep, `3p² - 2p³` of the progress `p`, so the transition starts and ends without a velocity jump. A zero duration completes at once. Use the weight with [`PoseBlend.Lerp`](/reference/smoke-animation/poseblend/) to fade between poses, or to fade a blend parameter between two values.

## Constructors

### Crossfade(float, float)

```csharp
public Crossfade(float Duration, float Elapsed)
```

A timed transition from one pose or blend target to another.

- `Duration`: The transition length in seconds.
- `Elapsed`: The seconds elapsed since the transition started.

[`Crossfade.Weight`](/reference/smoke-animation/crossfade/) is the target's blend weight: 0 when the crossfade starts, 1 once [`Crossfade.Duration`](/reference/smoke-animation/crossfade/) has elapsed, and non-decreasing in between. It follows smoothstep, `3p² - 2p³` of the progress `p`, so the transition starts and ends without a velocity jump. A zero duration completes at once. Use the weight with [`PoseBlend.Lerp`](/reference/smoke-animation/poseblend/) to fade between poses, or to fade a blend parameter between two values.

## Properties

### Duration

```csharp
public float Duration { readonly get; set; }
```

The transition length in seconds.

### Elapsed

```csharp
public float Elapsed { readonly get; set; }
```

The seconds elapsed since the transition started.

### Progress

```csharp
public readonly float Progress { get; }
```

The fraction of the duration elapsed, in \[0, 1\].

### Weight

```csharp
public readonly float Weight { get; }
```

The target's weight in \[0, 1\]; the source's weight is `1 - Weight`.

Signatures without a description:

```csharp
public readonly bool IsComplete { get; }
```

## Methods

### Start(float)

```csharp
public static Crossfade Start(float duration)
```

Starts a crossfade of `duration` seconds.

### Advance(float)

```csharp
public void Advance(float seconds)
```

Advances the crossfade by `seconds`. Elapsed time stops at the duration.

## Operators

```csharp
public static bool operator !=(Crossfade left, Crossfade right)
public static bool operator ==(Crossfade left, Crossfade right)
```
