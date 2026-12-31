---
title: "IAudioEngine"
description: "Portable 3D spatial audio playback and submix bus interface."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/IAudioEngine.cs)

Portable 3D spatial audio playback and submix bus interface.

```csharp
public interface IAudioEngine : IDisposable
```

## Properties

```csharp
int SampleRate { get; }
string BackendName { get; }
bool IsHardwareActive { get; }
AudioListener Listener { get; set; }
AudioReverbSettings Reverb { get; set; }
AudioDesensitizationState AuditoryDesensitization { get; set; }
```

## Methods

```csharp
float GetBusVolume(AudioBus bus)
void SetBusVolume(AudioBus bus, float volume)
bool IsBusMuted(AudioBus bus)
void SetBusMuted(AudioBus bus, bool muted)
void SetBusPaused(AudioBus bus, bool paused)
AudioVoiceHandle Play(AudioClip clip, in AudioPlayOptions options)
AudioVoiceHandle PlayStream(IAudioStreamSource source, in AudioPlayOptions options)
bool IsPlaying(AudioVoiceHandle handle)
void Stop(AudioVoiceHandle handle)
void StopBus(AudioBus bus)
void StopAll()
void SetPaused(AudioVoiceHandle handle, bool paused)
void SetVoicePosition(AudioVoiceHandle handle, Vector3 position, Vector3 velocity = default)
void SetVoiceVolume(AudioVoiceHandle handle, float volume)
void SetVoicePitch(AudioVoiceHandle handle, float pitch)
void SetVoiceOcclusion(AudioVoiceHandle handle, float occlusion)
AudioMixerStats GetStats()
```

## Related types

[`AudioBus`](/reference/smoke-audio/audiobus/), [`AudioClip`](/reference/smoke-audio/audioclip/), [`AudioDesensitizationState`](/reference/smoke-audio/audiodesensitizationstate/), [`AudioListener`](/reference/smoke-audio/audiolistener/), [`AudioMixerStats`](/reference/smoke-audio/audiomixerstats/), [`AudioPlayOptions`](/reference/smoke-audio/audioplayoptions/), [`AudioReverbSettings`](/reference/smoke-audio/audioreverbsettings/), [`AudioVoiceHandle`](/reference/smoke-audio/audiovoicehandle/), [`IAudioStreamSource`](/reference/smoke-audio/iaudiostreamsource/)
