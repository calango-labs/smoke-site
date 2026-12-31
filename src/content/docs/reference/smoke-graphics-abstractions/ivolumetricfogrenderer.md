---
title: "IVolumetricFogRenderer"
description: "A renderer that draws VolumetricFogSettings."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/VolumetricFog.cs)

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
