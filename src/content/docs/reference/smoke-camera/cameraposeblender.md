---
title: "CameraPoseBlender"
description: "Smoothly blends from a captured starting CameraPose toward a live target pose using smoothstep easing, spherical direction interpolation, and zero allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CameraPoseBlender.cs)

Smoothly blends from a captured starting [`CameraPose`](/reference/smoke-camera/camerapose/) toward a live target pose using smoothstep easing, spherical direction interpolation, and zero allocations.

```csharp
public struct CameraPoseBlender
```

## Properties

### IsBlending

```csharp
public readonly bool IsBlending { get; }
```

True while a transition is still in progress.

### Progress

```csharp
public readonly float Progress { get; }
```

Normalized linear blend progress in \[0, 1\].

## Methods

### StartBlend(CameraPose, float)

```csharp
public void StartBlend(CameraPose from, float durationSeconds)
```

Begins blending from `from` over `durationSeconds`.

### Cancel()

```csharp
public void Cancel()
```

Cancels any active transition so subsequent steps return the target pose directly.

### Step(float, CameraPose)

```csharp
public CameraPose Step(float dt, CameraPose target)
```

Advances the transition by `dt` seconds and returns the blended pose toward `target`.

## Related types

[`CameraPose`](/reference/smoke-camera/camerapose/)
