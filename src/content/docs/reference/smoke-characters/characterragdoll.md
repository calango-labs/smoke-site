---
title: "CharacterRagdoll"
description: "Hands the pose of an AnimatedCharacter to a RagdollRig and draws the simulated body."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke`, [source](/source/src/Smoke/Characters/CharacterRagdoll.cs)

Hands the pose of an [`AnimatedCharacter`](/reference/smoke-characters/animatedcharacter/) to a [`RagdollRig`](/reference/smoke-physics/ragdollrig/) and draws the simulated body. The size and mass of the body come from the skeleton and the mesh. Create one per model while loading. Any number of characters and threads can share it.

```csharp
public sealed class CharacterRagdoll
```

## Constructors

### CharacterRagdoll(SkinnedModelAsset, float, float?, Adjustment?)

```csharp
public CharacterRagdoll(SkinnedModelAsset model, float scale = 1, float? mass = null, CharacterRagdoll.Adjustment? adjust = null)
```

- `model`: A humanoid that stands up and looks along +Z in its rest pose. Its rig profile names the joints.
- `scale`: The [`Entity.Scale`](/reference/smoke-hosting/entity/) of the characters. A character of another size needs its own ragdoll.
- `mass`: The total mass in kilograms. By default it follows from the volume of the body.
- `adjust`: Changes the measured body.
- Throws `ArgumentException`: The skeleton lacks a joint of the trunk or limbs.

## Properties

### Shape

```csharp
public RagdollShape Shape { get; }
```

The measured body.

## Methods

### Activate(RagdollRig, AnimatedCharacter, Vector3)

```csharp
public void Activate(RagdollRig rig, AnimatedCharacter character, Vector3 velocity)
```

Starts to simulate the character from the pose it shows, without a jump. Its joints keep that pose until the rig gets another target.

- `rig`: A rig of the same physics world as the ground.
- `character`: A character that shows the model of this ragdoll.
- `velocity`: The velocity of the whole body in metres per second.

### ReadPose(AnimatedCharacter, Vector3, Span&lt;RagdollBonePose>)

```csharp
public void ReadPose(AnimatedCharacter character, Vector3 velocity, Span<RagdollBonePose> destination)
```

Reads the pose that the character shows, for [`RagdollReactionPool.TriggerHitReaction`](/reference/smoke-characters/ragdollreactionpool/). Pass it [`CharacterRagdoll.Shape`](/reference/smoke-characters/characterragdoll/) too.

### Apply(RagdollRig, AnimatedCharacter, float)

```csharp
public void Apply(RagdollRig rig, AnimatedCharacter character, float weight = 1)
```

Puts the simulated body in [`AnimatedCharacter.LocalPose`](/reference/smoke-characters/animatedcharacter/) and moves the character along with its hips. [`AnimatedCharacter.Commit`](/reference/smoke-characters/animatedcharacter/) draws it. Does not allocate.

- `rig`: An active rig.
- `character`: The character given to [`CharacterRagdoll.Activate`](/reference/smoke-characters/characterragdoll/).
- `weight`: Zero keeps the animated pose and one shows the simulated one. Lower it over time to stand up again.

## Related types

[`SkinnedModelAsset`](/reference/smoke-assets/skinnedmodelasset/), [`AnimatedCharacter`](/reference/smoke-characters/animatedcharacter/), [`CharacterRagdoll.Adjustment`](/reference/smoke-characters/characterragdoll-adjustment/), [`RagdollBonePose`](/reference/smoke-physics/ragdollbonepose/), [`RagdollRig`](/reference/smoke-physics/ragdollrig/), [`RagdollShape`](/reference/smoke-physics/ragdollshape/)
