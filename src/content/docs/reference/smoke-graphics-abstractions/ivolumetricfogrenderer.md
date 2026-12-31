---
title: "IVolumetricFogRenderer"
description: "A renderer that draws VolumetricFogSettings."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/VolumetricFog.cs)

A renderer that draws [`VolumetricFogSettings`](/reference/smoke-graphics-abstractions/volumetricfogsettings/).

```csharp
public interface IVolumetricFogRenderer
```

## Properties

### VolumetricFog

```csharp
VolumetricFogSettings? VolumetricFog { get; set; }
```

The fog, or `null` to draw none.

## Related types

[`VolumetricFogSettings`](/reference/smoke-graphics-abstractions/volumetricfogsettings/)
