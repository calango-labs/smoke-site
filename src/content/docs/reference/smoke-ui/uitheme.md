---
title: "UITheme"
description: "Extensible visual theme consumed by UICanvas."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UITheme.cs)

Extensible visual theme consumed by [`UICanvas`](/reference/smoke-ui/uicanvas/). Games can subclass or configure an instance and register it in [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/).

```csharp
public class UITheme
```

## Constructors

```csharp
public UITheme()
```

## Properties

```csharp
public static UITheme Default { get; }
public UIColorRgba PanelBackground { get; init; }
public UIColorRgba PanelBorder { get; init; }
public UIColorRgba HeaderBackground { get; init; }
public UIColorRgba RowBackground { get; init; }
public UIColorRgba RowSelectedBackground { get; init; }
public UIColorRgba RowBorder { get; init; }
public UIColorRgba RowSelectedBorder { get; init; }
public UIColorRgba SelectionAccent { get; init; }
public UIColorRgba TextPrimary { get; init; }
public UIColorRgba TextMuted { get; init; }
public UIColorRgba TextAccent { get; init; }
public UIColorRgba ProgressTrack { get; init; }
public UIColorRgba ProgressFill { get; init; }
public float PanelBorderThickness { get; init; }
public float RowBorderThickness { get; init; }
```

## Related types

[`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/)
