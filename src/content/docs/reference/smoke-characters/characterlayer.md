---
title: "CharacterLayer"
description: "One clip blended over what lies below it in an AnimatedCharacter, such as an aim pose or a hit reaction."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke`, [source](/source/src/Smoke/Characters/CharacterLayer.cs)

One clip blended over what lies below it in an [`AnimatedCharacter`](/reference/smoke-characters/animatedcharacter/), such as an aim pose or a hit reaction. Changes show in the next [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/), and every change of clip or weight takes the fade of the layer. Create it with [`AnimatedCharacter.AddLayer`](/reference/smoke-characters/animatedcharacter/).

```csharp
public sealed class CharacterLayer
```

## Properties

### Clip

```csharp
public AnimationClip? Clip { get; }
```

The clip being shown, also while it fades out. Null when the layer has no effect.

### Time

```csharp
public float Time { get; }
```

The clip time shown, in seconds.

### Weight

```csharp
public float Weight { get; set; }
```

The blend from 0 to 1 that the layer fades to while it plays. It starts at 1.

### IsPlaying

```csharp
public bool IsPlaying { get; }
```

False once the clip ended or was stopped, even if it is still fading out.

## Methods

### Loop(AnimationClip)

```csharp
public void Loop(AnimationClip clip)
```

Repeats a clip until another call changes it. The same clip keeps its time, so this can be called every step.

- Throws `ArgumentException`: The clip does not belong to the model.

### Play(AnimationClip)

```csharp
public void Play(AnimationClip clip)
```

Plays a clip once from its start, also when it is already playing. It fades out as it ends.

- Throws `ArgumentException`: The clip does not belong to the model.

### Stop()

```csharp
public void Stop()
```

Fades the clip out.

### Seek(float)

```csharp
public void Seek(float seconds)
```

Makes the next [`AnimatedCharacter.Advance`](/reference/smoke-characters/animatedcharacter/) show this clip time instead of adding its step. Call it every step to make the clip follow the simulation, so that a blow is seen in the step in which it does damage.

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/)
