---
title: "LocalLightingHostBuilderExtensions"
description: "Builder extensions for open ILocalLightSource composition."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/LocalLightingModule.cs)

Builder extensions for open [`ILocalLightSource`](/reference/smoke-world/ilocallightsource/) composition.

```csharp
public static class LocalLightingHostBuilderExtensions
```

## Methods

```csharp
public static GameHostBuilder AddLocalLighting(this GameHostBuilder builder, int maxLights = 4)
public static GameHostBuilder AddLocalLighting(this GameHostBuilder builder, LocalLightingPresenter presenter)
public static GameHostBuilder AddLocalLightSource(this GameHostBuilder builder, ILocalLightSource source)
```

## Related types

[`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/), [`ILocalLightSource`](/reference/smoke-world/ilocallightsource/), [`LocalLightingPresenter`](/reference/smoke-world/locallightingpresenter/)
