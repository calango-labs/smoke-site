---
title: "ShadowCascadeUpdatePolicy"
description: "Configuration for staggered cascade shadow map updates in IRenderSettings.ShadowCascadePolicy."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ShadowCascadeCacheTracker.cs)

Configuration for staggered cascade shadow map updates in [`IRenderSettings.ShadowCascadePolicy`](/reference/smoke-graphics-abstractions/irendersettings/). Nearest cascade (index 0) updates every frame while distant cascades update at configurable frame cadences or immediately on light/camera/scene invalidations.

```csharp
public readonly struct ShadowCascadeUpdatePolicy : IEquatable<ShadowCascadeUpdatePolicy>
```

## Constructors

```csharp
public ShadowCascadeUpdatePolicy()
```

## Properties

```csharp
public bool StaggeredUpdatesEnabled { get; init; }
public int FarCascadeInterval { get; init; }
public int OutermostCascadeInterval { get; init; }
public float MaxLightAngleDeltaDegrees { get; init; }
public float MaxCameraShiftFraction { get; init; }
public static ShadowCascadeUpdatePolicy Disabled { get; }
public static ShadowCascadeUpdatePolicy Default { get; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(ShadowCascadeUpdatePolicy left, ShadowCascadeUpdatePolicy right)
public static bool operator ==(ShadowCascadeUpdatePolicy left, ShadowCascadeUpdatePolicy right)
```
