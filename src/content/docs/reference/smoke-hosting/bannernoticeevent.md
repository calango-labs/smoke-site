---
title: "BannerNoticeEvent"
description: "Standard zero-allocation transient HUD banner notice published over GameEventBus."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/FeedbackEvents.cs)

Standard zero-allocation transient HUD banner notice published over [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

```csharp
public readonly struct BannerNoticeEvent : IEquatable<BannerNoticeEvent>
```

## Constructors

### BannerNoticeEvent(int, float, int)

```csharp
public BannerNoticeEvent(int CategoryId, float DurationSeconds, int Payload = 0)
```

Standard zero-allocation transient HUD banner notice published over [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

## Properties

```csharp
public int CategoryId { get; init; }
public float DurationSeconds { get; init; }
public int Payload { get; init; }
```

## Operators

```csharp
public static bool operator !=(BannerNoticeEvent left, BannerNoticeEvent right)
public static bool operator ==(BannerNoticeEvent left, BannerNoticeEvent right)
```
