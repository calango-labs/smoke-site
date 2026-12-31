---
title: "FpsMetricsSubsystem"
description: "Tracks smoothed FPS and frame time in milliseconds as a reusable GameSubsystem."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/FpsMetricsSubsystem.cs)

Tracks smoothed FPS and frame time in milliseconds as a reusable [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/).

```csharp
public sealed class FpsMetricsSubsystem : GameSubsystem, IDisposable, IAsyncDisposable
```

## Constructors

```csharp
public FpsMetricsSubsystem()
```

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Lower values run earlier in every phase. Ties preserve registration order.

Signatures without a description:

```csharp
public int DisplayedFps { get; }
public float DisplayedFrameMs { get; }
```

## Methods

### OnUpdate(in FrameStepContext)

```csharp
protected override void OnUpdate(in FrameStepContext frame)
```

Override for per-frame work. Runs once per frame after all fixed steps, even while the simulation is paused.

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`FrameStepContext`](/reference/smoke-hosting/framestepcontext/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/)
