---
title: Smoke.Audio
description: "Public types in Smoke.Audio: 30."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AudioBankEntryFormat`](/reference/smoke-audio/audiobankentryformat/) (enum): Audio payload storage format inside a cooked SMAB bank.
- [`AudioBankReader`](/reference/smoke-audio/audiobankreader/) (class): Loads cooked SMAB v1 audio banks and exposes zero-copy stream slices and clip decoding.
- [`AudioBankWriter`](/reference/smoke-audio/audiobankwriter/) (class): Packs named AudioClip or SMKA IMA-ADPCM cues into a SMAB v1 binary bank.
- [`AudioBus`](/reference/smoke-audio/audiobus/) (enum): Mixer submix bus routed into AudioBus.Master.
- [`AudioClip`](/reference/smoke-audio/audioclip/) (class): Immutable normalized float32 PCM audio clip (mono or interleaved stereo).
- [`AudioCueDefinition`](/reference/smoke-audio/audiocuedefinition/) (struct): Data-driven description of a 2D or 3D audio cue and its playback parameters.
- [`AudioCueId`](/reference/smoke-audio/audiocueid/) (struct): Typed numeric identifier for a data-driven audio cue registered in an AudioCueTable.
- [`AudioCueTable`](/reference/smoke-audio/audiocuetable/) (class): Allocation-free O(1) lookup table mapping integer cue IDs to AudioCueDefinition records.
- [`AudioDesensitizationState`](/reference/smoke-audio/audiodesensitizationstate/) (struct): Transient auditory desensitization state applied to the non-UI mix (muffling, low-frequency ringing, and ambient attenuation).
- [`AudioDistanceModel`](/reference/smoke-audio/audiodistancemodel/) (enum): Distance attenuation curves for 3D spatial voices.
- [`AudioEngine`](/reference/smoke-audio/audioengine/) (class): Real-time software 3D audio engine backed by WASAPI (Windows), CoreAudio (macOS), or a headless sink.
- [`AudioListener`](/reference/smoke-audio/audiolistener/) (struct): Orthonormal world-space listener frame aligned with Camera3D conventions.
- [`AudioLoop`](/reference/smoke-audio/audioloop/) (struct): Maintains a looped non-spatial voice across updates.
- [`AudioMixerStats`](/reference/smoke-audio/audiomixerstats/) (struct): Snapshot of mixer voice usage and output state.
- [`AudioPlayOptions`](/reference/smoke-audio/audioplayoptions/) (struct): Playback parameters for starting a 2D or 3D voice.
- [`AudioReverbSettings`](/reference/smoke-audio/audioreverbsettings/) (struct): Acoustic reverb zone parameters applied to the reverb send bus in Audio.AudioMixer.
- [`AudioSpatializer`](/reference/smoke-audio/audiospatializer/) (class): Pure functions for distance attenuation, constant-power stereo panning, and Doppler pitch shift.
- [`AudioVoiceHandle`](/reference/smoke-audio/audiovoicehandle/) (struct): Generational handle identifying a playing voice inside an IAudioEngine.
- [`EngineSound`](/reference/smoke-audio/enginesound/) (class): Blends looped recordings of one engine by rpm and load.
- [`EngineSoundLayer`](/reference/smoke-audio/enginesoundlayer/) (struct): A looped clip recorded at a steady Rpm, on or off throttle.
- [`IAudioEngine`](/reference/smoke-audio/iaudioengine/) (interface): Portable 3D spatial audio playback and submix bus interface.
- [`IAudioStreamSource`](/reference/smoke-audio/iaudiostreamsource/) (interface): Streaming PCM source consumed block-by-block by Audio.AudioMixer without per-block allocations.
- [`ImaAdpcmCodec`](/reference/smoke-audio/imaadpcmcodec/) (class): Pure-C#, BCL-only, Native AOT-safe 4-bit IMA-ADPCM codec (~4:1 compression vs 16-bit PCM) for compact ambient loops, music, and dialogue streaming.
- [`ImaAdpcmStreamSource`](/reference/smoke-audio/imaadpcmstreamsource/) (class): Zero-allocation streaming decoder for SMKA IMA-ADPCM payloads produced by ImaAdpcmCodec.
- [`OggVorbisDecoder`](/reference/smoke-audio/oggvorbisdecoder/) (class): Pure-C#, BCL-only, Native AOT-safe Ogg Vorbis I decoder producing immutable AudioClip instances.
- [`OggVorbisStreamSource`](/reference/smoke-audio/oggvorbisstreamsource/) (class): Pure-C#, BCL-only, Native AOT-safe Ogg Vorbis I streaming decoder (IAudioStreamSource) for high-fidelity compressed music, ambience, and dialogue with zero per-block heap allocations.
- [`SurfaceFoleyEvent`](/reference/smoke-audio/surfacefoleyevent/) (enum): Interaction event classes for surface Foley synthesis.
- [`SurfaceFoleyMaterial`](/reference/smoke-audio/surfacefoleymaterial/) (enum): Physical surface material categories for procedural SIMD Foley synthesis.
- [`SurfaceFoleySynthesizer`](/reference/smoke-audio/surfacefoleysynthesizer/) (class): Allocation-free procedural SIMD synthesizer for surface-aware footsteps, tire skids, impacts, and ricochets.
- [`WavAudioDecoder`](/reference/smoke-audio/wavaudiodecoder/) (class): BCL-only Native AOT RIFF/WAVE decoder and PCM-16 encoder.
