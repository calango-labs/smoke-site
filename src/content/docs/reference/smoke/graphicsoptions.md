---
title: "GraphicsOptions"
description: "Graphics quality preset, locks, and custom group mappers applied before Game.ConfigureRenderer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke/GameOptions.cs)

Graphics quality preset, locks, and custom group mappers applied before [`Game.ConfigureRenderer`](/reference/smoke/game/).

```csharp
public sealed class GraphicsOptions
```

## Constructors

```csharp
public GraphicsOptions()
```

## Properties

### DefaultPreset

```csharp
public GraphicsQualityLevel DefaultPreset { get; set; }
```

The initial quality preset. Ignored when [`GraphicsOptions.InitialSettings`](/reference/smoke/graphicsoptions/) is set or [`GraphicsOptions.AutoDetectPreset`](/reference/smoke/graphicsoptions/) finds a device.

### InitialSettings

```csharp
public GraphicsQualitySettings? InitialSettings { get; set; }
```

Explicit initial settings, such as saved user choices. Takes precedence over both presets. Locks still apply.

### AutoDetectPreset

```csharp
public bool AutoDetectPreset { get; set; }
```

Whether to choose the initial preset from the capabilities of the graphics device.

### Profile

```csharp
public GraphicsQualityProfile Profile { get; }
```

The presets, locks and mappers edited by the methods below. The game receives a copy when it starts.

## Methods

### SetPreset(GraphicsQualityLevel, GraphicsQualitySettings)

```csharp
public void SetPreset(GraphicsQualityLevel level, GraphicsQualitySettings settings)
```

Replaces the settings that `level` stands for.

### Lock(GraphicsQualityGroup, GraphicsQualityLevel, GraphicsQualityLevel)

```csharp
public void Lock(GraphicsQualityGroup group, GraphicsQualityLevel minimum = GraphicsQualityLevel.Low, GraphicsQualityLevel maximum = GraphicsQualityLevel.Ultra)
```

Limits a quality group to an inclusive range. Requests outside the range are clamped.

### Lock(GraphicsQualityGroup, GraphicsQualityLevel)

```csharp
public void Lock(GraphicsQualityGroup group, GraphicsQualityLevel exactLevel)
```

Fixes a quality group at one level, whatever preset is requested.

### Map(GraphicsQualityGroup, Action&lt;GraphicsQualityLevel, IRenderSettings>)

```csharp
public void Map(GraphicsQualityGroup group, Action<GraphicsQualityLevel, IRenderSettings> mapper)
```

Replaces how the engine translates the level of a quality group into renderer settings.

- `group`: The group to replace.
- `mapper`: Runs on the renderer thread each time quality is applied, in place of the built-in mapping for the group.

## Related types

[`GraphicsQualityGroup`](/reference/smoke-graphics-abstractions/graphicsqualitygroup/), [`GraphicsQualityLevel`](/reference/smoke-graphics-abstractions/graphicsqualitylevel/), [`GraphicsQualityProfile`](/reference/smoke-graphics-abstractions/graphicsqualityprofile/), [`GraphicsQualitySettings`](/reference/smoke-graphics-abstractions/graphicsqualitysettings/), [`IRenderSettings`](/reference/smoke-graphics-abstractions/irendersettings/)
