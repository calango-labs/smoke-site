---
title: "CharacterAnimationControl"
description: "Animation commands available to behavior modules during their tick."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/CharacterBehaviorHost.cs)

Animation commands available to behavior modules during their tick.

```csharp
public readonly struct CharacterAnimationControl
```

## Constructors

### CharacterAnimationControl(CharacterAnimator)

```csharp
public CharacterAnimationControl(CharacterAnimator animator)
```

Animation commands available to behavior modules during their tick.

## Properties

```csharp
public int ActionClip { get; }
```

## Methods

```csharp
public void SetFloat(int id, float value)
public void SetBool(int id, bool value)
public void FireTrigger(int id)
public void ClearTriggers(uint mask)
public void PlayAction(int clip)
public void CancelAction()
```

## Related types

[`CharacterAnimator`](/reference/smoke-characters/characteranimator/)
