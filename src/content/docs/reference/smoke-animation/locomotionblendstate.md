---
title: "LocomotionBlendState"
description: "Per-character state of a LocomotionBlend."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocomotionBlend.cs)

Per-character state of a [`LocomotionBlend`](/reference/smoke-animation/locomotionblend/).

```csharp
public struct LocomotionBlendState : IEquatable<LocomotionBlendState>
```

## Constructors

### LocomotionBlendState(float, float, float)

```csharp
public LocomotionBlendState(float Phase, float StationaryTime, float Speed)
```

Per-character state of a [`LocomotionBlend`](/reference/smoke-animation/locomotionblend/).

- `Phase`: The normalized cycle position of the moving clips, in \[0, 1).
- `StationaryTime`: The clip time of the stationary clip, in seconds.
- `Speed`: The smoothed ground speed that selects the blend, in model units per second.

## Properties

### Phase

```csharp
public float Phase { readonly get; set; }
```

The normalized cycle position of the moving clips, in \[0, 1).

### StationaryTime

```csharp
public float StationaryTime { readonly get; set; }
```

The clip time of the stationary clip, in seconds.

### Speed

```csharp
public float Speed { readonly get; set; }
```

The smoothed ground speed that selects the blend, in model units per second.

## Operators

```csharp
public static bool operator !=(LocomotionBlendState left, LocomotionBlendState right)
public static bool operator ==(LocomotionBlendState left, LocomotionBlendState right)
```
