---
title: "AudioCueHostBuilderExtensions"
description: "Public class in Smoke.Hosting."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/AudioCueSubsystem.cs)

```csharp
public static class AudioCueHostBuilderExtensions
```

## Methods

### AddAudioCues(GameHostBuilder, IAudioCueSink, int)

```csharp
public static GameHostBuilder AddAudioCues(this GameHostBuilder builder, IAudioCueSink sink, int capacity = 32)
```

Registers a borrowed sink. Omit this registration to run without audio output.

## Related types

[`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/), [`IAudioCueSink`](/reference/smoke-hosting/iaudiocuesink/)
