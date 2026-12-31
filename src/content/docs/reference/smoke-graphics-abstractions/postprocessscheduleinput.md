---
title: "PostProcessScheduleInput"
description: "Inputs for scheduling optional offscreen post-processing passes for a single frame."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/CinematicPostProcess.cs)

Inputs for scheduling optional offscreen post-processing passes for a single frame.

```csharp
public readonly struct PostProcessScheduleInput : IEquatable<PostProcessScheduleInput>
```

## Constructors

### PostProcessScheduleInput(bool, bool, bool, bool, bool, bool, bool, bool, bool, bool, bool, bool)

```csharp
public PostProcessScheduleInput(bool PostProcessingEnabled, bool HasAtmosphere, bool TaaActive, bool TaaHistoryValid, bool SingleSample, bool MotionBlurRequested, bool DepthOfFieldRequested, bool AmbientOcclusionActive, bool ContactShadowsActive, bool BloomActive, bool BackdropBlurActive, bool FsrEasuReady)
```

Inputs for scheduling optional offscreen post-processing passes for a single frame.

## Properties

```csharp
public bool PostProcessingEnabled { get; init; }
public bool HasAtmosphere { get; init; }
public bool TaaActive { get; init; }
public bool TaaHistoryValid { get; init; }
public bool SingleSample { get; init; }
public bool MotionBlurRequested { get; init; }
public bool DepthOfFieldRequested { get; init; }
public bool AmbientOcclusionActive { get; init; }
public bool ContactShadowsActive { get; init; }
public bool BloomActive { get; init; }
public bool BackdropBlurActive { get; init; }
public bool FsrEasuReady { get; init; }
```

## Operators

```csharp
public static bool operator !=(PostProcessScheduleInput left, PostProcessScheduleInput right)
public static bool operator ==(PostProcessScheduleInput left, PostProcessScheduleInput right)
```
