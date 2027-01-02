---
title: "HudWidgetHostBuilderExtensions"
description: "Builder extensions for registering IHudWidget contributors."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/IHudWidget.cs)

Builder extensions for registering [`IHudWidget`](/reference/smoke-ui/ihudwidget/) contributors.

```csharp
public static class HudWidgetHostBuilderExtensions
```

## Methods

### AddHudWidget(GameHostBuilder, IHudWidget)

```csharp
public static GameHostBuilder AddHudWidget(this GameHostBuilder builder, IHudWidget widget)
```

Registers a widget that the host draws in every [`GameHost.RenderFrame`](/reference/smoke-hosting/gamehost/) with a nonzero drawable size.

The widgets own the renderer's UI draw list. Draw all other screen UI through a widget too: a game that calls [`IUIRenderer.SetUIDrawList`](/reference/smoke-graphics-abstractions/iuirenderer/) itself, such as in its Draw method, replaces the widgets.

To choose the fonts, register an [`MsdfFontAtlasSet`](/reference/smoke-graphics-abstractions/msdffontatlasset/) with [`GameHostBuilder.UseService`](/reference/smoke-hosting/gamehostbuilder/). It is given to the renderer before the first draw and replaces an earlier [`IUIRenderer.SetUIFontAtlases`](/reference/smoke-graphics-abstractions/iuirenderer/) call. Without that service widgets use the built-in monospace font. Do not call SetUIFontAtlases with another set then, because the glyphs would not match the text layout.

### AddFpsOverlayWidget(GameHostBuilder, FpsMetricsSubsystem, bool)

```csharp
public static GameHostBuilder AddFpsOverlayWidget(this GameHostBuilder builder, FpsMetricsSubsystem metrics, bool enabled = false)
```

Registers an [`FpsOverlayWidget`](/reference/smoke-ui/fpsoverlaywidget/) with [`HudWidgetHostBuilderExtensions.AddHudWidget`](/reference/smoke-ui/hudwidgethostbuilderextensions/) and as a service, so the game can change [`FpsOverlayWidget.Enabled`](/reference/smoke-ui/fpsoverlaywidget/) later.

- `builder`: The builder of the host that draws the overlay.
- `metrics`: The source of the numbers. Also register it with [`GameHostBuilder.AddSubsystem`](/reference/smoke-hosting/gamehostbuilder/), or the overlay shows zero.
- `enabled`: Whether the overlay starts visible.

## Related types

[`FpsMetricsSubsystem`](/reference/smoke-hosting/fpsmetricssubsystem/), [`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/), [`IHudWidget`](/reference/smoke-ui/ihudwidget/)
