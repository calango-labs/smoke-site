---
title: "BannerTrackerSubsystem"
description: "Advances active BannerTracker timers during update and applies any BannerNoticeEvent published during fixed or variable update before the frame ends."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/BannerTracker.cs)

Advances active [`BannerTracker`](/reference/smoke-ui/bannertracker/) timers during update and applies any [`BannerNoticeEvent`](/reference/smoke-hosting/bannernoticeevent/) published during fixed or variable update before the frame ends.

```csharp
public sealed class BannerTrackerSubsystem : GameSubsystem, IDisposable, IAsyncDisposable
```

## Constructors

```csharp
public BannerTrackerSubsystem()
```

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Lower values run earlier in every phase. Ties preserve registration order.

## Methods

### OnInitialize()

```csharp
protected override void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

### OnUpdate(in FrameStepContext)

```csharp
protected override void OnUpdate(in FrameStepContext frame)
```

Override for per-frame work. Runs once per frame after all fixed steps, even while the simulation is paused.

### OnLateUpdate(in FrameStepContext)

```csharp
protected override void OnLateUpdate(in FrameStepContext frame)
```

Override for work that depends on the frame's final state, such as cameras. Runs once per frame after every OnUpdate, even while paused.

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`FrameStepContext`](/reference/smoke-hosting/framestepcontext/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/)
