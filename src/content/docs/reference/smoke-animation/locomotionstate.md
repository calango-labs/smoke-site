---
title: "LocomotionState"
description: "The playback state of one character's locomotion clip."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocomotionPlayback.cs)

The playback state of one character's locomotion clip.

```csharp
public struct LocomotionState : IEquatable<LocomotionState>
```

## Constructors

### LocomotionState(float, float, float)

```csharp
public LocomotionState(float Time, float Speed, float Yaw)
```

The playback state of one character's locomotion clip.

- `Time`: The clip time in \[0, duration).
- `Speed`: The smoothed ground distance per step.
- `Yaw`: The facing in radians about +Y, in (-π, π\]. Zero faces +Z, and π/2 faces +X.

## Properties

### Time

```csharp
public float Time { readonly get; set; }
```

The clip time in \[0, duration).

### Speed

```csharp
public float Speed { readonly get; set; }
```

The smoothed ground distance per step.

### Yaw

```csharp
public float Yaw { readonly get; set; }
```

The facing in radians about +Y, in (-π, π\]. Zero faces +Z, and π/2 faces +X.

### Orientation

```csharp
public readonly Quaternion Orientation { get; }
```

The facing as a rotation about +Y.

## Operators

```csharp
public static bool operator !=(LocomotionState left, LocomotionState right)
public static bool operator ==(LocomotionState left, LocomotionState right)
```
