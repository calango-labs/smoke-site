---
title: "HudWidgetHostBuilderExtensions"
description: "Builder extensions for registering IHudWidget contributors."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/IHudWidget.cs)

Builder extensions for registering [`IHudWidget`](/reference/smoke-ui/ihudwidget/) contributors.

```csharp
public static class HudWidgetHostBuilderExtensions
```

## Methods

### AddFpsOverlayWidget(GameHostBuilder, FpsMetricsSubsystem, bool)

```csharp
public static GameHostBuilder AddFpsOverlayWidget(this GameHostBuilder builder, FpsMetricsSubsystem metrics, bool enabled = false)
```

Registers a toggleable [`FpsOverlayWidget`](/reference/smoke-ui/fpsoverlaywidget/) both as an [`IHudWidget`](/reference/smoke-ui/ihudwidget/) contributor and as a resolvable service in [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/).

Signatures without a description:

```csharp
public static GameHostBuilder AddHudWidget(this GameHostBuilder builder, IHudWidget widget)
```

## Related types

[`FpsMetricsSubsystem`](/reference/smoke-hosting/fpsmetricssubsystem/), [`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/), [`IHudWidget`](/reference/smoke-ui/ihudwidget/)
