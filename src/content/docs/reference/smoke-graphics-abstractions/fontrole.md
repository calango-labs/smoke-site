---
title: "FontRole"
description: "Semantic MSDF font roles aligned with the default UI theme."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/UITypography.cs)

Semantic MSDF font roles aligned with the default UI theme.

```csharp
public enum FontRole : byte
```

## Values

- `TypewriterHeader = 0`: Oswald (SemiBold/Bold) — chapter titles, inventory/craft headers, location banners, and main objectives.
- `FieldReportBody = 1`: IBM Plex Sans (Regular/Medium/SemiBold) — item descriptions, field notes, subtitles, dialogues, and tooltips.
- `AnalogTabularNumber = 2`: IBM Plex Mono (Regular/Medium) — tabular HUD readouts (ammo, inventory kg, coordinates, timers).
- `HudIcon = 3`: HUD status icons drawn as 1 x 1 em MSDF glyphs.
