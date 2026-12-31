---
title: "AnimationEventTrack"
description: "Immutable sorted timeline of animation events with allocation-free interval queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationEvents.cs)

Immutable sorted timeline of animation events with allocation-free interval queries.

```csharp
public sealed class AnimationEventTrack
```

## Constructors

```csharp
public AnimationEventTrack(ReadOnlySpan<AnimationEvent> events)
```

## Properties

```csharp
public ReadOnlySpan<AnimationEvent> Events { get; }
```

## Methods

### CollectTriggered(float, float, float, bool, Span&lt;int>)

```csharp
public int CollectTriggered(float previousTime, float currentTime, float duration, bool wrapped, Span<int> outputIndices)
```

Writes indices of events triggered while advancing from `previousTime` (exclusive) to `currentTime` (inclusive). When `wrapped` is true, also collects events in `(previousTime, duration]` and `[0, currentTime]`.

## Related types

[`AnimationEvent`](/reference/smoke-animation/animationevent/)
