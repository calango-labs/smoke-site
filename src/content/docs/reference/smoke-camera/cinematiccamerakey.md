---
title: "CinematicCameraKey"
description: "Keyframed 3D camera pose along a cinematic track."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

Keyframed 3D camera pose along a cinematic track.

```csharp
public readonly struct CinematicCameraKey : IEquatable<CinematicCameraKey>
```

## Constructors

### CinematicCameraKey(long, Vector3, Vector3, float, bool)

```csharp
public CinematicCameraKey(long TimeMicroseconds, Vector3 Eye, Vector3 Target, float VerticalFovRadians = 1.0471976, bool IsCut = false)
```

Keyframed 3D camera pose along a cinematic track.

## Properties

```csharp
public long TimeMicroseconds { get; init; }
public Vector3 Eye { get; init; }
public Vector3 Target { get; init; }
public float VerticalFovRadians { get; init; }
public bool IsCut { get; init; }
```

## Operators

```csharp
public static bool operator !=(CinematicCameraKey left, CinematicCameraKey right)
public static bool operator ==(CinematicCameraKey left, CinematicCameraKey right)
```
