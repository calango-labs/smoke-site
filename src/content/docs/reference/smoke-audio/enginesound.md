---
title: "EngineSound"
description: "Blends looped recordings of one engine by rpm and load."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](/source/src/Smoke.Audio/EngineSound.cs)

Blends looped recordings of one engine by rpm and load. Neighbouring rpm layers and the on- and off-throttle sets crossfade at equal power, and each voice is pitched by `rpm / recorded rpm`, clamped to the mixer's range. A voice starts when its layer becomes audible and stops only after it has stayed silent, so it is never restarted while audible. Call [`EngineSound.Update`](/reference/smoke-audio/enginesound/) once per frame; it does not allocate.

```csharp
public sealed class EngineSound
```

Each sounding layer uses one voice, usually two, or four with off-throttle layers, plus voices fading out. Give the engine a high [`AudioPlayOptions.Priority`](/reference/smoke-audio/audioplayoptions/) so other sounds do not steal it.

## Constructors

### EngineSound(ReadOnlySpan&lt;EngineSoundLayer>, AudioPlayOptions, float)

```csharp
public EngineSound(ReadOnlySpan<EngineSoundLayer> layers, AudioPlayOptions options, float offThrottleVolume = 0.6)
```

- `layers`: The recordings, in any order. At least one must be on throttle.
- `options`: Bus, priority, reverb and spatial settings shared by every voice. [`AudioPlayOptions.Volume`](/reference/smoke-audio/audioplayoptions/) is the master volume; pitch, position, velocity and looping are set by this class.
- `offThrottleVolume`: Volume at zero load when there are no off-throttle layers.

## Properties

```csharp
public float OffThrottleVolume { get; }
```

## Methods

### Update(IAudioEngine, float, float, float, Vector3, Vector3, float)

```csharp
public void Update(IAudioEngine engine, float rpm, float load, float deltaSeconds, Vector3 position = default, Vector3 velocity = default, float volume = 1)
```

Follows the engine for one frame.

- `engine`: The same audio engine on every call.
- `rpm`: Current engine speed; non-finite or negative values count as zero.
- `load`: Throttle load in \[0, 1\].
- `deltaSeconds`: Frame time, which paces the voice fades.
- `position`: World position, used by spatial options.
- `velocity`: World velocity for Doppler.
- `volume`: Extra gain on top of the options' volume, for example to fade the engine out.

### Stop(IAudioEngine)

```csharp
public void Stop(IAudioEngine engine)
```

Stops every voice at once. To fade out instead, keep updating with a falling volume.

## Related types

[`AudioPlayOptions`](/reference/smoke-audio/audioplayoptions/), [`EngineSoundLayer`](/reference/smoke-audio/enginesoundlayer/), [`IAudioEngine`](/reference/smoke-audio/iaudioengine/)
