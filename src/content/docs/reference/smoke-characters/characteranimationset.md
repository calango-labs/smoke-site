---
title: "CharacterAnimationSet"
description: "The clips that a kind of character plays."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke`, [source](/source/src/Smoke/Characters/CharacterAnimationSet.cs)

The clips that a kind of character plays. It checks them against the model once, while loading. Immutable: any number of [`AnimatedCharacter`](/reference/smoke-characters/animatedcharacter/) instances can share one.

```csharp
public sealed class CharacterAnimationSet
```

## Constructors

### CharacterAnimationSet(SkinnedModelAsset, LocomotionBlend, AnimationClip?, ReadOnlySpan&lt;CharacterAction>, float)

```csharp
public CharacterAnimationSet(SkinnedModelAsset model, LocomotionBlend locomotion, AnimationClip? airborne = null, ReadOnlySpan<CharacterAction> actions = default, float airborneFade = 0.12)
```

Creates a set. Every clip must be one of `model`'s, so that the culling bounds cover it.

- `model`: The mesh, skeleton and clips. Use [`SkinnedModelAsset.WithClips`](/reference/smoke-assets/skinnedmodelasset/) to add clips from other files.
- `locomotion`: The speed blend, created with the model's skeleton.
- `airborne`: A looping clip played while the character is not grounded. The locomotion continues when null.
- `actions`: One-shot clips. [`CharacterAnimator.PlayAction`](/reference/smoke-characters/characteranimator/) takes an index into this list.
- `airborneFade`: Seconds to blend into and out of `airborne`.
- Throws `ArgumentException`: A clip or mask does not belong to the model.

### CharacterAnimationSet(SkinnedModelAsset, DirectionalLocomotion, AnimationClip?, ReadOnlySpan&lt;CharacterAction>, float)

```csharp
public CharacterAnimationSet(SkinnedModelAsset model, DirectionalLocomotion directions, AnimationClip? airborne = null, ReadOnlySpan<CharacterAction> actions = default, float airborneFade = 0.12)
```

Creates a set for characters that move in any direction while they face another, such as while aiming.

- `model`: The mesh, skeleton and clips.
- `directions`: The clips of each direction, created with the model's skeleton.
- `airborne`: A looping clip played while the character is not grounded. The locomotion continues when null.
- `actions`: One-shot clips. [`CharacterAnimator.PlayAction`](/reference/smoke-characters/characteranimator/) takes an index into this list.
- `airborneFade`: Seconds to blend into and out of `airborne`.
- Throws `ArgumentException`: A clip or mask does not belong to the model.

## Properties

### Model

```csharp
public SkinnedModelAsset Model { get; }
```

The mesh, skeleton and clips.

### Locomotion

```csharp
public LocomotionBlend Locomotion { get; }
```

The speed blend. With [`CharacterAnimationSet.Directions`](/reference/smoke-characters/characteranimationset/), the one that moves forward.

### Directions

```csharp
public DirectionalLocomotion? Directions { get; }
```

The clips of each direction, or null when the character only moves the way it faces.

### Airborne

```csharp
public AnimationClip? Airborne { get; }
```

The clip played while the character is not grounded.

### AirborneFade

```csharp
public float AirborneFade { get; }
```

Seconds to blend into and out of [`CharacterAnimationSet.Airborne`](/reference/smoke-characters/characteranimationset/).

### Actions

```csharp
public ReadOnlySpan<CharacterAction> Actions { get; }
```

The one-shot clips, in the order given.

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`DirectionalLocomotion`](/reference/smoke-animation/directionallocomotion/), [`LocomotionBlend`](/reference/smoke-animation/locomotionblend/), [`SkinnedModelAsset`](/reference/smoke-assets/skinnedmodelasset/), [`CharacterAction`](/reference/smoke-characters/characteraction/)
