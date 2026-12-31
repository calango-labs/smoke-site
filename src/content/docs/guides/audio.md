---
title: Play sound
description: Load or generate clips, play one-shots, loops and 3D sounds, control bus volumes, and test audio without a device.
---

[`AudioEngine`](/reference/smoke-audio/audioengine/) in `Smoke.Audio` mixes and plays sound. `Game` has no audio property, so your game creates an engine in `Load`, keeps it, and disposes it in `Unload`.

## Example

A beacon hums in 3D while you walk around it, and Space plays a ping. The clips are generated, so no asset file is needed.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Audio;
using Smoke.Hosting;
using Smoke.Platform;

await Game.RunAsync<Beacon>();

sealed class Beacon : Game
{
    private AudioEngine? _audio;
    private AudioClip _ping = null!;
    private Entity _player;

    protected override void Load()
    {
        _audio = AudioEngine.CreateDefault();
        _ping = Tone("ping", 880, 0.15f);
        var position = new Vector3(0, 0, -5);
        Scene.Add(Primitives.Sphere(0.5f), position, new(1, .65f, 0));
        _player = Scene.Add(Primitives.Cube(), color: new(0, .85f, 1));
        Camera.Follow(_player);
        _audio.Play(Tone("hum", 220, 1),
            AudioPlayOptions.Create3D(position, AudioBus.Ambient, volume: 0.2f, loop: true));
    }

    protected override bool HandleInput(in InputEvent input)
    {
        if (input is { Kind: InputEventKind.Key, IsDown: true, IsRepeat: false, Key: KeyCode.Space })
            _audio!.Play(_ping, AudioPlayOptions.Create2D(AudioBus.UI, volume: 0.3f));
        return false;
    }

    protected override void Update(float deltaTime)
    {
        _player.Position += Movement * (4 * deltaTime);
        _audio!.Listener = AudioListener.FromCameraOrientation(_player.Position, Camera.GetCamera());
        _audio.Advance(deltaTime); // Moves voices forward when there is no device.
    }

    protected override void Unload() => _audio?.Dispose();

    private static AudioClip Tone(string name, float hertz, float seconds)
    {
        var samples = new float[(int)(48000 * seconds)];
        for (var i = 0; i < samples.Length; i++)
            samples[i] = 0.5f * MathF.Sin(MathF.Tau * hertz * i / 48000);
        return AudioClip.CreateFromOwned(name, 48000, 1, samples);
    }
}
```

## Clips and files

An [`AudioClip`](/reference/smoke-audio/audioclip/) holds mono or interleaved stereo float samples. Clips are not disposable and many voices can share one. Load clips in `Load`, not during play.

```csharp
using Smoke.Audio;

static class Sounds
{
    public static AudioClip Wav(string path) => WavAudioDecoder.LoadFile(path);
    public static AudioClip Ogg(string path) => OggVorbisDecoder.LoadFile(path);
    public static OggVorbisStreamSource Music(string path) => OggVorbisStreamSource.FromFile(path);
}
```

WAV input is PCM at 8, 16, 24 or 32 bits, or 32-bit float. Ogg input is Vorbis. For many cues in one file, see [`AudioBankReader`](/reference/smoke-audio/audiobankreader/). Play a stream source with `PlayStream`. Give each voice its own source, call `Reset` to replay it, and dispose it only after its voice stops. The engine does not dispose it.

## Voices, loops and buses

- `Play` returns an [`AudioVoiceHandle`](/reference/smoke-audio/audiovoicehandle/). Keep it to call `Stop`, `SetPaused`, `SetVoiceVolume`, `SetVoicePitch` or `SetVoicePosition`. Calls on a finished voice do nothing.
- A looping voice plays until you stop it. [`AudioLoop`](/reference/smoke-audio/audioloop/) keeps one non-spatial loop alive across updates.
- The engine has 64 voices by default. When all are busy, `Play` takes over a less important voice by `Priority` (higher wins, 128 by default) or returns an invalid handle.
- The buses are `Master`, `Sfx`, `Ambient` and `UI`. `Master` scales the others. `SetBusVolume` accepts 0 upward and clamps to 2.
- A paused game does not pause audio. Call `SetBusPaused` or `SetBusMuted` yourself.
- Call the engine from one thread, the game thread. `HandleInput` and `Update` both run on it.

## 3D sound

`Create3D` makes a spatial voice. Positions and distances are in world units, read as metres. Volume is full within `MinDistance` (1.5) and silent from `MaxDistance` (40). Stereo clips are downmixed to mono.

The listener starts at the origin facing -Z with +Y up, and it does not follow the camera. Set `Listener` every `Update`. `AudioListener.FromCamera` puts the ears at the camera eye. `FromCameraOrientation` puts them on your character and keeps the camera's left and right.

Doppler is off by default. Set `dopplerFactor` and pass velocities in metres per second. Occlusion and reverb send range from 0 to 1. Reverb is silent until you set `AudioEngine.Reverb`.

## No audio device

`CreateDefault` uses WASAPI on Windows and CoreAudio on macOS. Without a usable device it returns a silent engine where `IsHardwareActive` is `false`. A silent engine advances only through `Advance`, so call it in `Update` as the example does. With a device, `Advance` does nothing. Pass `diagnosticHandler` to learn why the device failed.

## Common mistakes

- Expecting `Game` to own an engine. Create one and dispose it in `Unload`.
- Skipping `Advance`. With no device, one-shots never finish and `IsPlaying` stays `true`.
- Setting only the voice position. Spatial sound also needs `Listener`.
- Creating the engine or decoding files inside `Update`. Do both in `Load`.
- Using `CreateDefault` in tests. Use `CreateHeadless`.

## Check it

Let the test supply the engine. `CreateHeadless` opens no device, and `GetStats` reports the voices.

```csharp
using Smoke;
using Smoke.Audio;
using Smoke.Testing;
using Xunit;

public sealed class Chime : Game
{
    public AudioEngine Audio { get; } = AudioEngine.CreateHeadless();
    public AudioVoiceHandle Voice { get; private set; }

    protected override void Load() => Voice = Audio.Play(
        new AudioClip("beep", 48000, 1, new float[4800]), AudioPlayOptions.Create2D());

    protected override void Update(float deltaTime) => Audio.Advance(deltaTime);
    protected override void Unload() => Audio.Dispose();
}

public sealed class ChimeTests
{
    [Fact]
    public async Task OneShotFinishes()
    {
        await using var session = await GameTestSession<Chime>.CreateAsync(() => new Chime());
        Assert.True(session.Game.Audio.IsPlaying(session.Game.Voice));
        session.AdvanceBy(0.5);
        Assert.False(session.Game.Audio.IsPlaying(session.Game.Voice));
        Assert.Equal(0, session.Game.Audio.GetStats().ActiveVoices);
    }
}
```

In a game that uses `CreateDefault`, pass the factory through the constructor so the test can give it `CreateHeadless`. To check samples, call `RenderHeadless` on a headless engine.

## Limits

- On Windows the engine does not reconnect. If the output device is removed, sound stops until you create a new engine.
- Sound outputs as stereo.
- The engine decodes WAV, Ogg Vorbis and its own bank format. It does not decode MP3 or FLAC.
