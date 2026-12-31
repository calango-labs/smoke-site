---
title: "LocomotionClip"
description: "A looping clip placed in a locomotion blend space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocomotionBlend.cs)

A looping clip placed in a locomotion blend space.

```csharp
public readonly struct LocomotionClip : IEquatable<LocomotionClip>
```

## Constructors

### LocomotionClip(AnimationClip, float)

```csharp
public LocomotionClip(AnimationClip Clip, float StrideLength)
```

A looping clip placed in a locomotion blend space.

- `Clip`: The looping clip.
- `StrideLength`: The ground distance one loop covers, in the character's model units, or zero for a stationary clip such as an idle. The clip's blend position is its natural speed, `StrideLength / Duration`.

## Properties

### Clip

```csharp
public AnimationClip Clip { get; init; }
```

The looping clip.

### StrideLength

```csharp
public float StrideLength { get; init; }
```

The ground distance one loop covers, in the character's model units, or zero for a stationary clip such as an idle. The clip's blend position is its natural speed, `StrideLength / Duration`.

### Speed

```csharp
public float Speed { get; }
```

The ground speed at which the clip plays at its authored rate, in model units per second.

Signatures without a description:

```csharp
public bool IsStationary { get; }
```

## Operators

```csharp
public static bool operator !=(LocomotionClip left, LocomotionClip right)
public static bool operator ==(LocomotionClip left, LocomotionClip right)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/)
