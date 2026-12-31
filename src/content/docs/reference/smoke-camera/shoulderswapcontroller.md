---
title: "ShoulderSwapController"
description: "Smoothly blends the third-person over-shoulder camera offset between right (+1) and left (-1) shoulders."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/ShoulderSwapController.cs)

Smoothly blends the third-person over-shoulder camera offset between right (+1) and left (-1) shoulders. Default-initialized instances start on the right shoulder (+1).

```csharp
public struct ShoulderSwapController
```

## Properties

```csharp
public readonly bool IsLeftShoulder { get; }
public readonly float TargetSide { get; }
public readonly float CurrentSide { get; }
```

## Methods

### Toggle()

```csharp
public void Toggle()
```

Toggles between right and left shoulder targets.

### Reset()

```csharp
public void Reset()
```

Resets immediately to the default right shoulder (+1).

### Step(float, float)

```csharp
public float Step(float deltaSeconds, float sharpness = 12)
```

Advances the smooth shoulder blend and returns the current signed offset (-1..+1).
