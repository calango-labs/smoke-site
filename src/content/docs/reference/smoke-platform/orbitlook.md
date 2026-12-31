---
title: "OrbitLook"
description: "Pointer look for an orbit camera: converts pointer movement into yaw and pitch angles and decides when the pointer should be captured."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/OrbitLook.cs)

Pointer look for an orbit camera: converts pointer movement into yaw and pitch angles and decides when the pointer should be captured. The tuning (angle per pixel and pitch limits) belongs to the caller.

```csharp
public readonly struct OrbitLook : IEquatable<OrbitLook>
```

## Constructors

### OrbitLook(float, float, float)

```csharp
public OrbitLook(float RadiansPerPixel, float MinPitch, float MaxPitch)
```

Pointer look for an orbit camera: converts pointer movement into yaw and pitch angles and decides when the pointer should be captured. The tuning (angle per pixel and pitch limits) belongs to the caller.

- `RadiansPerPixel`: The angle one pixel of pointer movement turns at sensitivity one.
- `MinPitch`: The lowest pitch in radians. It must not exceed `MaxPitch`.
- `MaxPitch`: The highest pitch in radians.

## Properties

### RadiansPerPixel

```csharp
public float RadiansPerPixel { get; init; }
```

The angle one pixel of pointer movement turns at sensitivity one.

### MinPitch

```csharp
public float MinPitch { get; init; }
```

The lowest pitch in radians. It must not exceed `MaxPitch`.

### MaxPitch

```csharp
public float MaxPitch { get; init; }
```

The highest pitch in radians.

## Methods

### ShouldCapture(bool, bool, bool)

```csharp
public static bool ShouldCapture(bool mouseLook, bool windowFocused, bool menuOpen)
```

The pointer is captured only while a person is playing (not in profile or scripted runs), the window has focus, and no menu page is open, so every menu keeps a visible pointer that can hover and click.

### Apply(float, float, float, float, float, bool)

```csharp
public (float Yaw, float Pitch) Apply(float yaw, float pitch, float deltaX, float deltaY, float sensitivity, bool invertY)
```

Applies a pointer movement in pixels to the orbit angles. Moving right turns the yaw down and moving down lowers the pitch, which `invertY` flips. The pitch is clamped to the limits, and a non-finite movement leaves both angles unchanged.

- `yaw`: The current yaw in radians.
- `pitch`: The current pitch in radians.
- `deltaX`: The horizontal pointer movement in pixels.
- `deltaY`: The vertical pointer movement in pixels, positive downward.
- `sensitivity`: The player's multiplier on [`OrbitLook.RadiansPerPixel`](/reference/smoke-platform/orbitlook/).
- `invertY`: Flips the pitch direction.

## Operators

```csharp
public static bool operator !=(OrbitLook left, OrbitLook right)
public static bool operator ==(OrbitLook left, OrbitLook right)
```
