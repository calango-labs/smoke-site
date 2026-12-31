---
title: "PostProcessSchedule"
description: "Resolved set of offscreen post-processing passes scheduled for a frame."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/CinematicPostProcess.cs)

Resolved set of offscreen post-processing passes scheduled for a frame.

```csharp
public readonly struct PostProcessSchedule : IEquatable<PostProcessSchedule>
```

## Constructors

### PostProcessSchedule(bool, bool, bool, bool, bool, bool)

```csharp
public PostProcessSchedule(bool RunTaa, bool RunMotionBlur, bool RunDepthOfField, bool RunSsao, bool RunBloomOrBackdrop, bool RunFsrEasu)
```

Resolved set of offscreen post-processing passes scheduled for a frame.

## Properties

```csharp
public bool RunTaa { get; init; }
public bool RunMotionBlur { get; init; }
public bool RunDepthOfField { get; init; }
public bool RunSsao { get; init; }
public bool RunBloomOrBackdrop { get; init; }
public bool RunFsrEasu { get; init; }
public bool AnyOffscreenPass { get; }
```

## Operators

```csharp
public static bool operator !=(PostProcessSchedule left, PostProcessSchedule right)
public static bool operator ==(PostProcessSchedule left, PostProcessSchedule right)
```
