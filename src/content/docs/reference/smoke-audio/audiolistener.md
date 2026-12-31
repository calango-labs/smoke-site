---
title: "AudioListener"
description: "Orthonormal world-space listener frame aligned with Camera3D conventions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/AudioListener.cs)

Orthonormal world-space listener frame aligned with [`Camera3D`](/reference/smoke-mathematics/camera3d/) conventions.

```csharp
public readonly struct AudioListener : IEquatable<AudioListener>
```

## Constructors

### AudioListener(Vector3, Vector3, Vector3, Vector3, Vector3)

```csharp
public AudioListener(Vector3 Position, Vector3 Forward, Vector3 Up, Vector3 Right, Vector3 Velocity)
```

Orthonormal world-space listener frame aligned with [`Camera3D`](/reference/smoke-mathematics/camera3d/) conventions.

## Properties

```csharp
public Vector3 Position { get; init; }
public Vector3 Forward { get; init; }
public Vector3 Up { get; init; }
public Vector3 Right { get; init; }
public Vector3 Velocity { get; init; }
public static AudioListener Default { get; }
```

## Methods

### FromCamera(in Camera3D, Vector3)

```csharp
public static AudioListener FromCamera(in Camera3D camera, Vector3 velocity = default)
```

Creates a listener positioned at the camera eye using the camera orientation.

### FromCameraOrientation(Vector3, in Camera3D, Vector3)

```csharp
public static AudioListener FromCameraOrientation(Vector3 position, in Camera3D camera, Vector3 velocity = default)
```

Creates a listener at an explicit world position using the camera's right/up/forward basis.

Signatures without a description:

```csharp
public static AudioListener Create(Vector3 position, Vector3 forward, Vector3 up, Vector3 velocity = default)
```

## Operators

```csharp
public static bool operator !=(AudioListener left, AudioListener right)
public static bool operator ==(AudioListener left, AudioListener right)
```

## Related types

[`Camera3D`](/reference/smoke-mathematics/camera3d/)
