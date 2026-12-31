---
title: "AnimationCadenceLod"
description: "Tracks which character and sample cadence own one cached joint palette slot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationCadenceLod.cs)

Tracks which character and sample cadence own one cached joint palette slot.

```csharp
public struct AnimationCadenceLod
```

## Properties

### Reduced

```csharp
public readonly bool Reduced { get; }
```

Whether the slot samples its pose less often than once per present.

### Interval

```csharp
public readonly int Interval { get; }
```

Current frame cadence interval (1, MiddleInterval, or FarInterval).

Signatures without a description:

```csharp
public readonly AnimationDetailLevel Level { get; }
```

## Methods

### ShouldSample(int, ulong, float, bool)

```csharp
public bool ShouldSample(int owner, ulong presented, float distanceSquared, bool restarted)
```

Chooses when to replace the palette using [`AnimationLodPolicy.Default`](/reference/smoke-animation/animationlodpolicy/).

### ShouldSample(int, ulong, float, bool, in AnimationLodPolicy)

```csharp
public bool ShouldSample(int owner, ulong presented, float distanceSquared, bool restarted, in AnimationLodPolicy policy)
```

Chooses when to replace the palette without changing the character's locomotion clock.

Signatures without a description:

```csharp
public bool ShouldSample(int owner, ulong presented, float distanceSquared, bool restarted, bool visible, bool important, int offscreenInterval, in AnimationLodPolicy policy)
```

## Related types

[`AnimationDetailLevel`](/reference/smoke-animation/animationdetaillevel/), [`AnimationLodPolicy`](/reference/smoke-animation/animationlodpolicy/)
