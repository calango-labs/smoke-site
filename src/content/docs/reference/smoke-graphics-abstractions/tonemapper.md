---
title: "ToneMapper"
description: "Curve that brings linear scene colour into display range."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ToneMapper.cs)

Curve that brings linear scene colour into display range.

```csharp
public enum ToneMapper
```

## Values

- `Aces = 0`: ACES fit with the renderer's own split tone. [`ColorGrade`](/reference/smoke-graphics-abstractions/colorgrade/) works on the linear colour.
- `Hable = 1`: Hable filmic curve per channel, with no split tone of its own. [`ColorGrade`](/reference/smoke-graphics-abstractions/colorgrade/) works on the sRGB-encoded colour, so its contrast, saturation and tints act on what the screen shows.
- `Filmic = 2`: [`ToneMapper.Hable`](/reference/smoke-graphics-abstractions/tonemapper/) in the shadows and midtones, with a long shoulder in place of its white point at 1: bright clouds, water glints and lamps keep their shape and drift toward white instead of clipping. Grades like [`ToneMapper.Hable`](/reference/smoke-graphics-abstractions/tonemapper/).
