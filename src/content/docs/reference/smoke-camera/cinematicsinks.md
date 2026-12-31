---
title: "CinematicSinks"
description: "Optional output sinks invoked by CinematicSequencer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

Optional output sinks invoked by [`CinematicSequencer`](/reference/smoke-camera/cinematicsequencer/). All delegates are optional for headless use.

```csharp
public readonly struct CinematicSinks : IEquatable<CinematicSinks>
```

## Constructors

### CinematicSinks(Action&lt;Camera3D>?, Action&lt;int, int>?, Action&lt;int>?, Action&lt;int>?, Action&lt;int>?, Action&lt;int>?, Action&lt;int>?)

```csharp
public CinematicSinks(Action<Camera3D>? ApplyCamera = null, Action<int, int>? PlayAuthoredClip = null, Action<int>? PlayCinematicAudio = null, Action<int>? StopCinematicAudio = null, Action<int>? ShowSubtitle = null, Action<int>? ClearSubtitle = null, Action<int>? DispatchEvent = null)
```

Optional output sinks invoked by [`CinematicSequencer`](/reference/smoke-camera/cinematicsequencer/). All delegates are optional for headless use.

## Properties

```csharp
public Action<Camera3D>? ApplyCamera { get; init; }
public Action<int, int>? PlayAuthoredClip { get; init; }
public Action<int>? PlayCinematicAudio { get; init; }
public Action<int>? StopCinematicAudio { get; init; }
public Action<int>? ShowSubtitle { get; init; }
public Action<int>? ClearSubtitle { get; init; }
public Action<int>? DispatchEvent { get; init; }
```

## Operators

```csharp
public static bool operator !=(CinematicSinks left, CinematicSinks right)
public static bool operator ==(CinematicSinks left, CinematicSinks right)
```

## Related types

[`Camera3D`](/reference/smoke-mathematics/camera3d/)
