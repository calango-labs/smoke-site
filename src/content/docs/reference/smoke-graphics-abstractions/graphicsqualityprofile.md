---
title: "GraphicsQualityProfile"
description: "Configurable mapping from GraphicsQualitySettings and presets to IRenderSettings."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsQuality.cs)

Configurable mapping from [`GraphicsQualitySettings`](/reference/smoke-graphics-abstractions/graphicsqualitysettings/) and presets to [`IRenderSettings`](/reference/smoke-graphics-abstractions/irendersettings/). Supports overriding preset definitions, locking per-group bounds, and replacing per-group mappers.

```csharp
public sealed class GraphicsQualityProfile
```

## Constructors

```csharp
public GraphicsQualityProfile()
```

## Methods

### Resolve(GraphicsQualitySettings)

```csharp
public GraphicsQualitySettings Resolve(GraphicsQualitySettings requested)
```

Validates `requested` and clamps every group against configured locks.

### Apply(IRenderSettings, GraphicsQualityLevel)

```csharp
public GraphicsQualitySettings Apply(IRenderSettings renderer, GraphicsQualityLevel presetLevel)
```

Resolves and applies a preset level to `renderer`, returning the effective settings.

### Apply(IRenderSettings, GraphicsQualitySettings)

```csharp
public GraphicsQualitySettings Apply(IRenderSettings renderer, GraphicsQualitySettings requested)
```

Resolves locks and applies every quality group plus render scale to `renderer`.

### Clone()

```csharp
public GraphicsQualityProfile Clone()
```

Creates an independent copy so callers can freeze options before starting a runtime session.

### ApplyDefaultGroup(GraphicsQualityGroup, GraphicsQualityLevel, IRenderSettings)

```csharp
public static void ApplyDefaultGroup(GraphicsQualityGroup group, GraphicsQualityLevel level, IRenderSettings renderer)
```

Applies the engine's built-in mapping for a single quality group.

Signatures without a description:

```csharp
public GraphicsQualitySettings GetPreset(GraphicsQualityLevel level)
public void SetPreset(GraphicsQualityLevel level, GraphicsQualitySettings settings)
public void Lock(GraphicsQualityGroup group, GraphicsQualityLevel minimum = GraphicsQualityLevel.Low, GraphicsQualityLevel maximum = GraphicsQualityLevel.Ultra)
public void Lock(GraphicsQualityGroup group, GraphicsQualityLevel exactLevel)
public void ClearLock(GraphicsQualityGroup group)
public GraphicsQualityLock? GetLock(GraphicsQualityGroup group)
public void Map(GraphicsQualityGroup group, Action<GraphicsQualityLevel, IRenderSettings> mapper)
public void ClearMap(GraphicsQualityGroup group)
```

## Related types

[`GraphicsQualityGroup`](/reference/smoke-graphics-abstractions/graphicsqualitygroup/), [`GraphicsQualityLevel`](/reference/smoke-graphics-abstractions/graphicsqualitylevel/), [`GraphicsQualityLock`](/reference/smoke-graphics-abstractions/graphicsqualitylock/), [`GraphicsQualitySettings`](/reference/smoke-graphics-abstractions/graphicsqualitysettings/), [`IRenderSettings`](/reference/smoke-graphics-abstractions/irendersettings/)
