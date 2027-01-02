---
title: "CharacterLayerPlayback"
description: "Playback state for one layer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/CharacterAnimator.cs)

Playback state for one layer. Markers use (previous, current\], including zero on the first advance.

```csharp
public struct CharacterLayerPlayback
```

## Properties

```csharp
public readonly bool Active { get; }
public readonly int Clip { get; }
```

## Methods

### Seek(float)

```csharp
public void Seek(float seconds)
```

Makes the next [`CharacterLayerPlayback.Advance`](/reference/smoke-characters/characterlayerplayback/) go to this clip time instead of adding its step.

### Advance&lt;TEvent>(float, float, float, float, ReadOnlySpan&lt;AnimationMarker&lt;TEvent>>, Span&lt;TEvent>, out CharacterLayerSample)

```csharp
public int Advance<TEvent>(float deltaSeconds, float duration, float fadeIn, float fadeOut, ReadOnlySpan<AnimationMarker<TEvent>> markers, Span<TEvent> output, out CharacterLayerSample sample) where TEvent : unmanaged
```

Advances all crossed markers even when the caller skips sampling. A short output drops excess markers.

Signatures without a description:

```csharp
public void Play(int clip)
public void Cancel()
public static CharacterLayerSample Evaluate(int clip, float time, float duration, float fadeIn, float fadeOut)
```

## Related types

[`CharacterLayerSample`](/reference/smoke-characters/characterlayersample/)
