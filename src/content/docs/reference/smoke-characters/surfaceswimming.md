---
title: "SurfaceSwimming"
description: "Swimming and diving rules for the on-foot player."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/SurfaceSwimming.cs)

Swimming and diving rules for the on-foot player. The capsule's feet remain below the waterline.

```csharp
public static class SurfaceSwimming
```

## Methods

### ShoulderDrawOffset(float, float, float)

```csharp
public static float ShoulderDrawOffset(float shoulderY, float waterY, float surfaceWeight)
```

Surface presentation offset when the float pose would leave the shoulders too high.

### BreathingDrawOffset(float, float, float, float)

```csharp
public static float BreathingDrawOffset(float shoulderY, float headY, float waterY, float travelingSurfaceWeight)
```

Allows the traveling swimmer to breathe once the body reaches the surface.

### StrokeHandOffset(float, float, float, float, float, float)

```csharp
public static Vector3 StrokeHandOffset(float sweep, float reach, float travel, float shoulderY, float waterY, float surfaceWeight)
```

Wrist target relative to its shoulder, in the swimmer's heading frame before body pitch.

Signatures without a description:

```csharp
public static bool IsDiving(bool wasDiving, int verticalInput, float waterDepth, float feetBelowSurface)
public static float DiveVerticalVelocity(float feetY, float waterY, float groundY, int verticalInput, float deltaSeconds)
public static bool IsSwimming(bool wasSwimming, float waterDepth, float feetBelowSurface)
public static Vector2 HorizontalVelocity(Vector2 groundVelocity)
public static float TargetFeetHeight(float waterY, float groundY)
public static float VerticalVelocity(float feetY, float waterY, float nextGroundY)
public static float VerticalVelocity(float feetY, float waterY, float nextGroundY, float waterRiseRate)
```
