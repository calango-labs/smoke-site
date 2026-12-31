---
title: "BannerTracker"
description: "Allocation-free fixed-slot registry of transient HUD banner timers and integer payloads fed directly or via BannerNoticeEvent on GameEventBus."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/BannerTracker.cs)

Allocation-free fixed-slot registry of transient HUD banner timers and integer payloads fed directly or via [`BannerNoticeEvent`](/reference/smoke-hosting/bannernoticeevent/) on [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

```csharp
public sealed class BannerTracker
```

## Constructors

### BannerTracker(int)

```csharp
public BannerTracker(int maxCategories = 16)
```

Allocation-free fixed-slot registry of transient HUD banner timers and integer payloads fed directly or via [`BannerNoticeEvent`](/reference/smoke-hosting/bannernoticeevent/) on [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

## Properties

```csharp
public int Capacity { get; }
```

## Methods

```csharp
public void Show(int categoryId, float durationSeconds, int payload = 0, bool extendOnly = false)
public void Tick(float deltaSeconds)
public float GetRemainingSeconds(int categoryId)
public int GetPayload(int categoryId)
public bool IsActive(int categoryId)
public void Clear(int categoryId)
public void ClearAll()
```
