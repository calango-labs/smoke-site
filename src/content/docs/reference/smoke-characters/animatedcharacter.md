---
title: "AnimatedCharacter"
description: "One animated, skinned character in a GameScene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke`, [source](/source/src/Smoke/Characters/AnimatedCharacter.Replacement.cs)

One animated, skinned character in a [`GameScene`](/reference/smoke-hosting/gamescene/). Create it during Load.

```csharp
public sealed class AnimatedCharacter
```

Call [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/) once per fixed step and then [`AnimatedCharacter.Commit`](/reference/smoke-characters/animatedcharacter/). Advance moves the clocks and writes the animated pose to [`AnimatedCharacter.LocalPose`](/reference/smoke-characters/animatedcharacter/) and [`AnimatedCharacter.ModelTransforms`](/reference/smoke-characters/animatedcharacter/). Between the two calls, IK, aiming or a ragdoll can change [`AnimatedCharacter.LocalPose`](/reference/smoke-characters/animatedcharacter/) and hit tests can read the pose. Commit makes the result visible: until then the entity keeps the whole previous pose and place.

Every order is safe. Without a Commit the character stays drawn as last committed. After two Advances, one Commit shows the second pose, and changes made to the first pose are lost. A second Commit repeats the first, including any later change to [`AnimatedCharacter.LocalPose`](/reference/smoke-characters/animatedcharacter/).

The character's place comes from Advance and [`AnimatedCharacter.Restart`](/reference/smoke-characters/animatedcharacter/), so Commit replaces a position or orientation set on [`AnimatedCharacter.Entity`](/reference/smoke-characters/animatedcharacter/). [`Entity.Scale`](/reference/smoke-hosting/entity/) and [`Entity.Visible`](/reference/smoke-hosting/entity/) stay under the game's control. The model faces +Z, as glTF defines. Use the character from the scene's owning thread. Its updates do not allocate.

## Constructors

### AnimatedCharacter(GameScene, CharacterAnimationSet, Vector3, Vector3?, CharacterAnimator?)

```csharp
public AnimatedCharacter(GameScene scene, CharacterAnimationSet set, Vector3 position = default, Vector3? color = null, CharacterAnimator? animator = null)
```

Adds the character to a scene that is still loading, standing in the first locomotion clip.

- `scene`: The scene that draws it. Characters that share a set are drawn as instances.
- `set`: The model and clips.
- `position`: The world-space position of the model origin, normally the feet.
- `color`: A tint with components from 0 to 1. White when omitted.
- `animator`: Plays the actions. Give each character its own. An animator without parameters is created when omitted.
- Throws `InvalidOperationException`: The scene is sealed.

## Properties

### Entity

```csharp
public Entity Entity { get; }
```

The entity that draws the body. Entities attached to a socket have their own visibility.

### AnimationSet

```csharp
public CharacterAnimationSet AnimationSet { get; }
```

The model and clips in use. [`AnimatedCharacter.ReplaceAnimationSet`](/reference/smoke-characters/animatedcharacter/) changes them.

### Animator

```csharp
public CharacterAnimator Animator { get; }
```

Plays the actions of the set by index, and holds the game's animation parameters.

### LocalPose

```csharp
public Span<JointTransform> LocalPose { get; }
```

The local transform of each joint, in skeleton order. [`AnimatedCharacter.Commit`](/reference/smoke-characters/animatedcharacter/) draws what it holds. The span stays usable for the character's lifetime, but the next [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/) or [`AnimatedCharacter.Restart`](/reference/smoke-characters/animatedcharacter/) overwrites its content.

### ModelTransforms

```csharp
public Span<Matrix4x4> ModelTransforms { get; }
```

The model-space matrix of each joint, computed from [`AnimatedCharacter.LocalPose`](/reference/smoke-characters/animatedcharacter/) by [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/) and again by [`AnimatedCharacter.Commit`](/reference/smoke-characters/animatedcharacter/). It is writable because solvers such as [`TwoBoneIK`](/reference/smoke-animation/twoboneik/) keep it up to date with the local pose. A change made only here is lost on Commit. It has the same lifetime as [`AnimatedCharacter.LocalPose`](/reference/smoke-characters/animatedcharacter/).

### World

```csharp
public Matrix4x4 World { get; }
```

Transforms model space to world space for the place given to the last [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/) or [`AnimatedCharacter.Restart`](/reference/smoke-characters/animatedcharacter/). It matches [`AnimatedCharacter.ModelTransforms`](/reference/smoke-characters/animatedcharacter/), also before [`AnimatedCharacter.Commit`](/reference/smoke-characters/animatedcharacter/).

### Events

```csharp
public ReadOnlySpan<int> Events { get; }
```

The markers that the last [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/) reached, each reported once. The next Advance or [`AnimatedCharacter.Restart`](/reference/smoke-characters/animatedcharacter/) replaces them, so read them after every step.

## Methods

### Attach(Entity, in AssetSocketBinding, in Transform3)

```csharp
public void Attach(Entity entity, in AssetSocketBinding socket, in Transform3 grip)
```

Makes a rigid entity, such as a weapon, follow a socket. Call it only while loading. Every [`AnimatedCharacter.Commit`](/reference/smoke-characters/animatedcharacter/) then sets the entity's position, orientation and scale, so it is drawn in the same frame as the body.

- `entity`: Another entity of the same scene.
- `socket`: A joint or node of the model, from [`SkinnedModelAsset.GetSocket`](/reference/smoke-assets/skinnedmodelasset/).
- `grip`: The entity's place relative to the socket, in model units. [`Transform3.Identity`](/reference/smoke-mathematics/transform3/) puts its origin on the socket.
- Throws `InvalidOperationException`: The scene is sealed, or the character's scale is not uniform.
- Throws `ArgumentException`: The entity or socket cannot be used, or the entity is already attached to this character.

The entity keeps its own culling bounds and visibility: hide it together with the body. Animated joint scale does not reach it, but [`Entity.Scale`](/reference/smoke-hosting/entity/) of the character does. It must stay uniform: [`AnimatedCharacter.Commit`](/reference/smoke-characters/animatedcharacter/) refuses any other scale.

### AddLayer(BoneMask?, float, bool, bool)

```csharp
public CharacterLayer AddLayer(BoneMask? mask = null, float fade = 0.12, bool overAction = false, bool isAdditive = false)
```

Adds a layer above the ones added before it, to show clips at the same time as the locomotion and the action. Create layers while loading. Only characters with layers pay for them.

- `mask`: The joints it moves. The whole body when null.
- `fade`: Seconds of every transition of the layer.
- `overAction`: Draws it over the action of the [`AnimatedCharacter.Animator`](/reference/smoke-characters/animatedcharacter/), such as a hit during an attack, instead of under it, such as an aim pose.
- `isAdditive`: Adds the movement since the first frame of the clip to the pose below, instead of replacing that pose.
- Throws `ArgumentException`: The mask does not belong to the model.

### Advance(float, in CharacterState, Vector3)

```csharp
public void Advance(float deltaTime, in CharacterState state, Vector3 facing)
```

Advances the animation by one step and evaluates the pose. Nothing visible changes until [`AnimatedCharacter.Commit`](/reference/smoke-characters/animatedcharacter/).

- `deltaTime`: The step in seconds. Zero evaluates the pose again without moving the clocks.
- `state`: The place, speed and ground contact, normally from [`CharacterController.Step`](/reference/smoke-physics/charactercontroller/).
- `facing`: The world direction to face. Only its horizontal part counts. A vertical or zero direction keeps the current one.
- Throws `InvalidOperationException`: The animator plays an action that the set does not have.

### Commit()

```csharp
public void Commit()
```

Draws the current [`AnimatedCharacter.LocalPose`](/reference/smoke-characters/animatedcharacter/) at the current place from the next frame on, and moves the attached entities with it.

- Throws `InvalidOperationException`: An entity is attached and the character's scale is not uniform.

### Restart(Vector3, Vector3)

```csharp
public void Restart(Vector3 position, Vector3 facing)
```

Moves the character to a new place in its initial pose, for a respawn or teleport, and commits it. Cancels the action and the layers, clears [`AnimatedCharacter.Events`](/reference/smoke-characters/animatedcharacter/), and restarts the motion history of the body and attached entities, so the jump causes no motion blur. The animator's parameters and triggers are kept.

- `position`: The world-space position.
- `facing`: The world direction to face, as in [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/).

### ReplaceAnimationSet(CharacterAnimationSet)

```csharp
public void ReplaceAnimationSet(CharacterAnimationSet set)
```

Changes the model and clips while the character lives, for example after its file was edited. Call it between steps, on the renderer thread. It also works after the scene is sealed.

- Throws `ArgumentException`: The model has joints with other names, order or parents, or lacks the socket of an attached entity. The character keeps its current set, as it does when the renderer refuses the new mesh.

The entity, place, locomotion, animator parameters and attached entities stay. The pose also stays until the next [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/).

The action keeps its index and its time in seconds, up to the duration of the new clip. A marker that was already reported is not reported again, even if it moved. Markers are told apart by their identifiers, and one that now lies before the current time is reported by the next [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/). An action that `set` does not have is canceled.

Each [`CharacterLayer`](/reference/smoke-characters/characterlayer/) continues with the clip of the same name, at the same time and weight, and stops at once if there is none. Sockets are found again by name. The game must get clips again before it passes them to a layer.

A new mesh reaches every entity that shares the old one, so replace the set of each of them in the same step. They are still drawn as instances. A [`CharacterRagdoll`](/reference/smoke-characters/characterragdoll/) keeps the proportions of the model it was made from.

## Related types

[`BoneMask`](/reference/smoke-animation/bonemask/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`AssetSocketBinding`](/reference/smoke-assets/assetsocketbinding/), [`CharacterAnimationSet`](/reference/smoke-characters/characteranimationset/), [`CharacterAnimator`](/reference/smoke-characters/characteranimator/), [`CharacterLayer`](/reference/smoke-characters/characterlayer/), [`Entity`](/reference/smoke-hosting/entity/), [`GameScene`](/reference/smoke-hosting/gamescene/), [`Transform3`](/reference/smoke-mathematics/transform3/), [`CharacterState`](/reference/smoke-physics/characterstate/)
