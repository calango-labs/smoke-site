---
title: "AudioLoop"
description: "Maintains a looped non-spatial voice across updates."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](/source/src/Smoke.Audio/AudioLoop.cs)

Maintains a looped non-spatial voice across updates.

```csharp
public struct AudioLoop
```

## Methods

```csharp
public void Update(IAudioEngine engine, AudioClip clip, AudioBus bus, float volume, byte priority, float occlusion, float pitch = 1)
public void Stop(IAudioEngine engine)
```

## Related types

[`AudioBus`](/reference/smoke-audio/audiobus/), [`AudioClip`](/reference/smoke-audio/audioclip/), [`IAudioEngine`](/reference/smoke-audio/iaudioengine/)
