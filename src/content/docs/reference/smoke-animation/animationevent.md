---
title: "AnimationEvent"
description: "A named event placed at a clip-local time (e.g., footstep, melee hit frame, reload trigger)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationEvents.cs)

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
