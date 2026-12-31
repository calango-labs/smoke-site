---
title: "AnimationCadenceLod"
description: "Tracks which character and sample cadence own one cached joint palette slot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationCadenceLod.cs)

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
