---
title: "AnimationEvent"
description: "A named event placed at a clip-local time (e.g., footstep, melee hit frame, reload trigger)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationEvents.cs)

A named event placed at a clip-local time (e.g., footstep, melee hit frame, reload trigger).

```csharp
public readonly struct AnimationEvent : IEquatable<AnimationEvent>
```

## Constructors

```csharp
public AnimationEvent(float time, string name)
```

## Properties

```csharp
public float Time { get; }
public string Name { get; }
```

## Operators

```csharp
public static bool operator !=(AnimationEvent left, AnimationEvent right)
public static bool operator ==(AnimationEvent left, AnimationEvent right)
```
