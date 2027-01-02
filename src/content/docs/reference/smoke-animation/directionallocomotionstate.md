---
title: "DirectionalLocomotionState"
description: "Per-character state of a DirectionalLocomotion."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/DirectionalLocomotion.cs)

Per-character state of a [`DirectionalLocomotion`](/reference/smoke-animation/directionallocomotion/).

```csharp
public struct DirectionalLocomotionState : IEquatable<DirectionalLocomotionState>
```

## Constructors

### DirectionalLocomotionState(float, float, Vector2)

```csharp
public DirectionalLocomotionState(float Phase, float StationaryTime, Vector2 Velocity)
```

Per-character state of a [`DirectionalLocomotion`](/reference/smoke-animation/directionallocomotion/).

- `Phase`: The normalized cycle position of the moving clips, in \[0, 1).
- `StationaryTime`: The clip time of the idle, in seconds.
- `Velocity`: The smoothed velocity that selects the blend: X to the character's left and Y forward, in model units per second.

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

The clip time of the idle, in seconds.

### Velocity

```csharp
public Vector2 Velocity { readonly get; set; }
```

The smoothed velocity that selects the blend: X to the character's left and Y forward, in model units per second.

## Operators

```csharp
public static bool operator !=(DirectionalLocomotionState left, DirectionalLocomotionState right)
public static bool operator ==(DirectionalLocomotionState left, DirectionalLocomotionState right)
```
