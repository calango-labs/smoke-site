---
title: "CharacterAnimator"
description: "Character animation parameters and layers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/CharacterAnimator.cs)

Character animation parameters and layers. Playback clocks advance independently of pose cadence.

```csharp
public sealed class CharacterAnimator
```

## Constructors

```csharp
public CharacterAnimator(int floatCount, int boolCount, int triggerCount)
```

## Properties

```csharp
public int ActionClip { get; }
```

## Methods

```csharp
public void SetFloat(int id, float value)
public float GetFloat(int id)
public void SetBool(int id, bool value)
public bool GetBool(int id)
public void FireTrigger(int id)
public void ClearTriggers(uint mask)
public void PlayAction(int clip)
public void CancelAction()
public int AdvanceAction<TEvent>(float deltaSeconds, float duration, float fadeIn, float fadeOut, ReadOnlySpan<AnimationMarker<TEvent>> markers, Span<TEvent> output, out CharacterLayerSample sample) where TEvent : unmanaged
public bool ConsumeTrigger(int id)
```

## Related types

[`CharacterLayerSample`](/reference/smoke-characters/characterlayersample/)
