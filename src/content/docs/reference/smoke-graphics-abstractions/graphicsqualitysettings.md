---
title: "GraphicsQualitySettings"
description: "Per-group quality selections and internal render scale applied to an IRenderSettings target."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsQuality.cs)

Per-group quality selections and internal render scale applied to an [`IRenderSettings`](/reference/smoke-graphics-abstractions/irendersettings/) target.

```csharp
public readonly struct GraphicsQualitySettings : IEquatable<GraphicsQualitySettings>
```

## Constructors

```csharp
public GraphicsQualitySettings()
```

## Fields

```csharp
public const float MinRenderScale = 0.5
public const float MaxRenderScale = 1
```

## Properties

```csharp
public GraphicsQualityLevel Shadows { get; init; }
public GraphicsQualityLevel PostProcess { get; init; }
public GraphicsQualityLevel AntiAliasing { get; init; }
public GraphicsQualityLevel Water { get; init; }
public GraphicsQualityLevel ViewDistance { get; init; }
public GraphicsQualityLevel Foliage { get; init; }
public GraphicsQualityLevel Effects { get; init; }
public float RenderScale { get; init; }
```

## Methods

### Preset(GraphicsQualityLevel)

```csharp
public static GraphicsQualitySettings Preset(GraphicsQualityLevel level)
```

Returns the engine's baseline settings for the requested preset tier.

### SuggestPreset(GraphicsDeviceInfo?)

```csharp
public static GraphicsQualityLevel SuggestPreset(GraphicsDeviceInfo? device)
```

Suggests an initial preset from adapter capabilities without hard-coding vendor names.

Signatures without a description:

```csharp
public GraphicsQualityLevel GetGroup(GraphicsQualityGroup group)
public GraphicsQualitySettings WithGroup(GraphicsQualityGroup group, GraphicsQualityLevel level)
public void Validate()
```

## Operators

```csharp
public static bool operator !=(GraphicsQualitySettings left, GraphicsQualitySettings right)
public static bool operator ==(GraphicsQualitySettings left, GraphicsQualitySettings right)
```

## Related types

[`GraphicsDeviceInfo`](/reference/smoke-graphics-abstractions/graphicsdeviceinfo/), [`GraphicsQualityGroup`](/reference/smoke-graphics-abstractions/graphicsqualitygroup/), [`GraphicsQualityLevel`](/reference/smoke-graphics-abstractions/graphicsqualitylevel/)
