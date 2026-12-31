---
title: "AnimationMarker<TEvent>"
description: "Public struct in Smoke.Characters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/CharacterAnimator.cs)

```csharp
public readonly struct AnimationMarker<TEvent> : IEquatable<AnimationMarker<TEvent>> where TEvent : unmanaged
```

## Constructors

```csharp
public AnimationMarker(float NormalizedTime, TEvent Id)
```

## Properties

```csharp
public float NormalizedTime { get; init; }
public TEvent Id { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationMarker<TEvent> left, AnimationMarker<TEvent> right)
public static bool operator ==(AnimationMarker<TEvent> left, AnimationMarker<TEvent> right)
```
