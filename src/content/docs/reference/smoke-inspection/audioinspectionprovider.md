---
title: "AudioInspectionProvider"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public static class AudioInspectionProvider
```

## Methods

### MeasureHeadlessSignal(AudioEngine, int)

```csharp
public static AudioSignalMeasurement MeasureHeadlessSignal(AudioEngine engine, int frameCount = 512)
```

Renders a headless stereo mix buffer from [`AudioEngine`](/reference/smoke-audio/audioengine/) and measures actual Peak/RMS amplitude. Does not touch physical audio hardware.

Signatures without a description:

```csharp
public static AudioSubsystemInspection Unavailable(string reason)
public static AudioSubsystemInspection Capture(IAudioEngine? audio, IReadOnlyList<(string Id, AudioVoiceHandle Handle, Vector3? Position, float Volume, float Pitch, float Occlusion, float? MinDistance, float? MaxDistance)>? sources = null, AudioSignalMeasurement? headlessSignal = null)
```

## Related types

[`AudioEngine`](/reference/smoke-audio/audioengine/), [`AudioVoiceHandle`](/reference/smoke-audio/audiovoicehandle/), [`IAudioEngine`](/reference/smoke-audio/iaudioengine/), [`AudioSignalMeasurement`](/reference/smoke-inspection/audiosignalmeasurement/), [`AudioSubsystemInspection`](/reference/smoke-inspection/audiosubsysteminspection/)
