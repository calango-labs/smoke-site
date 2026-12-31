---
title: "IAudioCueSink"
description: "Receives gameplay audio cues without requiring a particular mixer or device."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/AudioCueSubsystem.cs)

Receives gameplay audio cues without requiring a particular mixer or device.

```csharp
public interface IAudioCueSink
```

## Methods

```csharp
void Dispatch(in AudioCueEvent cue)
```

## Related types

[`AudioCueEvent`](/reference/smoke-hosting/audiocueevent/)
