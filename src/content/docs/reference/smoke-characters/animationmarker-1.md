---
title: "AnimationMarker<TEvent>"
description: "Public struct in Smoke.Characters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/CharacterAnimator.cs)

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
