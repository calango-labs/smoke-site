---
title: "CharacterAnimator"
description: "Character animation parameters and layers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/CharacterAnimator.cs)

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

### SeekAction(float)

```csharp
public void SeekAction(float seconds)
```

Makes the next [`CharacterAnimator.AdvanceAction`](/reference/smoke-characters/characteranimator/) go to this clip time instead of adding its step. Call it every step to make the action follow the simulation, so that a blow is seen in the step in which it does damage. Markers on the way are reported once.

Signatures without a description:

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
