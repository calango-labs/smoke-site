---
title: "FeedbackEventsHostBuilderExtensions"
description: "Builder extensions for reserving standard framework feedback channels on GameEventBus."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/FeedbackEvents.cs)

Builder extensions for reserving standard framework feedback channels on [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

```csharp
public static class FeedbackEventsHostBuilderExtensions
```

## Methods

```csharp
public static GameHostBuilder AddStandardFeedbackEvents(this GameHostBuilder builder, int hapticCapacity = 8, int cameraImpulseCapacity = 8, int bannerNoticeCapacity = 16, int audioCueCapacity = 32)
```

## Related types

[`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/)
