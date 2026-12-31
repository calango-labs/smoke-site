---
title: "FeedbackEventsHostBuilderExtensions"
description: "Builder extensions for reserving standard framework feedback channels on GameEventBus."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/FeedbackEvents.cs)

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
