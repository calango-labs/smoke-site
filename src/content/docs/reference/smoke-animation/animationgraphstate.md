---
title: "AnimationGraphState"
description: "Named clip state inside a declarative AnimationStateGraph."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnimationStateGraph.cs)

Named clip state inside a declarative [`AnimationStateGraph`](/reference/smoke-animation/animationstategraph/).

```csharp
public readonly struct AnimationGraphState : IEquatable<AnimationGraphState>
```

## Constructors

### AnimationGraphState(string, AnimationClip, bool, float)

```csharp
public AnimationGraphState(string Name, AnimationClip Clip, bool Loop = true, float PlaybackSpeed = 1)
```

Named clip state inside a declarative [`AnimationStateGraph`](/reference/smoke-animation/animationstategraph/).

## Properties

```csharp
public string Name { get; init; }
public AnimationClip Clip { get; init; }
public bool Loop { get; init; }
public float PlaybackSpeed { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationGraphState left, AnimationGraphState right)
public static bool operator ==(AnimationGraphState left, AnimationGraphState right)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/)
