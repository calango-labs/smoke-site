---
title: "AudioEngine"
description: "Real-time software 3D audio engine backed by WASAPI (Windows), CoreAudio (macOS), or a headless sink."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioEngine.cs)

Real-time software 3D audio engine backed by WASAPI (Windows), CoreAudio (macOS), or a headless sink.

```csharp
public sealed class AudioEngine : IAudioEngine, IDisposable
```

## Properties

```csharp
public int SampleRate { get; }
public string BackendName { get; }
public bool IsHardwareActive { get; }
public AudioListener Listener { get; set; }
public AudioReverbSettings Reverb { get; set; }
public AudioDesensitizationState AuditoryDesensitization { get; set; }
```

## Methods

### CreateDefault(int, int, Action&lt;string>?)

```csharp
public static AudioEngine CreateDefault(int maxVoices = 64, int sampleRate = 48000, Action<string>? diagnosticHandler = null)
```

Creates an audio engine using the host OS audio backend, falling back cleanly to a silent null output when no hardware endpoint is available.

### CreateHeadless(int, int)

```csharp
public static AudioEngine CreateHeadless(int maxVoices = 64, int sampleRate = 48000)
```

Creates a deterministic headless audio engine suitable for unit tests and profiling without an audio device.

### RenderHeadless(Span&lt;float>)

```csharp
public void RenderHeadless(Span<float> interleavedStereo)
```

Renders interleaved stereo float32 frames directly from the underlying mixer (headless testing and profiling).

### Advance(double)

```csharp
public void Advance(double elapsedSeconds)
```

Advances the mixer by `elapsedSeconds` of audio time when no audio device is driving it, so voices progress and one-shots finish exactly as on a real device that discards its samples. Does nothing when a hardware backend is active, because the device clock pulls the mixer itself.

Signatures without a description:

```csharp
public float GetBusVolume(AudioBus bus)
public void SetBusVolume(AudioBus bus, float volume)
public bool IsBusMuted(AudioBus bus)
public void SetBusMuted(AudioBus bus, bool muted)
public void SetBusPaused(AudioBus bus, bool paused)
public AudioVoiceHandle Play(AudioClip clip, in AudioPlayOptions options)
public AudioVoiceHandle PlayStream(IAudioStreamSource source, in AudioPlayOptions options)
public bool IsPlaying(AudioVoiceHandle handle)
public void Stop(AudioVoiceHandle handle)
public void StopBus(AudioBus bus)
public void StopAll()
public void SetPaused(AudioVoiceHandle handle, bool paused)
public void SetVoicePosition(AudioVoiceHandle handle, Vector3 position, Vector3 velocity = default)
public void SetVoiceVolume(AudioVoiceHandle handle, float volume)
public void SetVoicePitch(AudioVoiceHandle handle, float pitch)
public void SetVoiceOcclusion(AudioVoiceHandle handle, float occlusion)
public void SetSpatialVoiceParameters(AudioVoiceHandle handle, Vector3 position, float volume, float pitch, Vector3 velocity = default)
public AudioMixerStats GetStats()
public void Dispose()
```

## Related types

[`AudioBus`](/reference/smoke-audio/audiobus/), [`AudioClip`](/reference/smoke-audio/audioclip/), [`AudioDesensitizationState`](/reference/smoke-audio/audiodesensitizationstate/), [`AudioListener`](/reference/smoke-audio/audiolistener/), [`AudioMixerStats`](/reference/smoke-audio/audiomixerstats/), [`AudioPlayOptions`](/reference/smoke-audio/audioplayoptions/), [`AudioReverbSettings`](/reference/smoke-audio/audioreverbsettings/), [`AudioVoiceHandle`](/reference/smoke-audio/audiovoicehandle/), [`IAudioEngine`](/reference/smoke-audio/iaudioengine/), [`IAudioStreamSource`](/reference/smoke-audio/iaudiostreamsource/)
