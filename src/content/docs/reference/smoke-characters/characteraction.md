---
title: "CharacterAction"
description: "A one-shot clip played over the locomotion, such as an attack, a reload or a hit reaction."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke`, [source](/source/src/Smoke/Characters/CharacterAnimationSet.cs)

A one-shot clip played over the locomotion, such as an attack, a reload or a hit reaction.

```csharp
public readonly struct CharacterAction : IEquatable<CharacterAction>
```

## Constructors

### CharacterAction(AnimationClip, float, float, BoneMask?, ReadOnlyMemory&lt;AnimationMarker&lt;int>>)

```csharp
public CharacterAction(AnimationClip Clip, float FadeIn = 0.08, float FadeOut = 0.15, BoneMask? Mask = null, ReadOnlyMemory<AnimationMarker<int>> Markers = default)
```

A one-shot clip played over the locomotion, such as an attack, a reload or a hit reaction.

- `Clip`: A clip of the character's model.
- `FadeIn`: Seconds to blend from the locomotion into the clip.
- `FadeOut`: Seconds to blend back before the clip ends.
- `Mask`: The joints it moves. The whole body when null.
- `Markers`: Events reported in [`AnimatedCharacter.Events`](/reference/smoke-characters/animatedcharacter/) when playback reaches their normalized time.

## Properties

### Clip

```csharp
public AnimationClip Clip { get; init; }
```

A clip of the character's model.

### FadeIn

```csharp
public float FadeIn { get; init; }
```

Seconds to blend from the locomotion into the clip.

### FadeOut

```csharp
public float FadeOut { get; init; }
```

Seconds to blend back before the clip ends.

### Mask

```csharp
public BoneMask? Mask { get; init; }
```

The joints it moves. The whole body when null.

### Markers

```csharp
public ReadOnlyMemory<AnimationMarker<int>> Markers { get; init; }
```

Events reported in [`AnimatedCharacter.Events`](/reference/smoke-characters/animatedcharacter/) when playback reaches their normalized time.

## Operators

```csharp
public static bool operator !=(CharacterAction left, CharacterAction right)
public static bool operator ==(CharacterAction left, CharacterAction right)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`BoneMask`](/reference/smoke-animation/bonemask/)
