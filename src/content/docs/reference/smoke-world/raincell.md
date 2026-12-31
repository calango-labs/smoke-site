---
title: "RainCell"
description: "Single drifting convective rain cell with progressive cloud condensation and radial rainfall profile."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/RainCellField.cs)

Single drifting convective rain cell with progressive cloud condensation and radial rainfall profile.

```csharp
public struct RainCell
```

## Fields

```csharp
public Vector2 Center
public Vector2 Radii
public float CloudBaseAltitude
public RainCellPhase Phase
public float PhaseElapsedSeconds
public float PhaseDurationSeconds
public float CloudDensity
public float PeakIntensity
public float CurrentIntensity
public float ThunderCooldownSeconds
```

## Properties

```csharp
public readonly bool IsActive { get; }
```

## Methods

```csharp
public readonly ViewportRainCloud ToViewportRainCloud()
```

## Related types

[`ViewportRainCloud`](/reference/smoke-graphics-abstractions/viewportraincloud/), [`RainCellPhase`](/reference/smoke-world/raincellphase/)
