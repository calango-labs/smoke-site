---
title: "GameSubsystem"
description: "Base class for modular gameplay systems managed by GameHost."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameSubsystem.cs)

Base class for modular gameplay systems managed by [`GameHost`](/reference/smoke-hosting/gamehost/). Subclasses override only the lifecycle hooks they need (Template Method pattern).

```csharp
public abstract class GameSubsystem : IDisposable, IAsyncDisposable
```

## Constructors

```csharp
protected GameSubsystem()
```

## Properties

### ExecutionOrder

```csharp
public virtual int ExecutionOrder { get; }
```

Lower values run earlier in every phase. Ties preserve registration order.

### IsEnabled

```csharp
public bool IsEnabled { get; set; }
```

Allows temporarily disabling fixed/update/late-update callbacks without detaching the subsystem.

### Context

```csharp
protected GameContext Context { get; }
```

The host context providing access to services, events, and the simulation clock.

### Services

```csharp
protected GameServiceRegistry Services { get; }
```

Shortcut for [`GameContext.Services`](/reference/smoke-hosting/gamecontext/). Throws before the subsystem is attached.

### Events

```csharp
protected GameEventBus Events { get; }
```

Shortcut for [`GameContext.Events`](/reference/smoke-hosting/gamecontext/). Throws before the subsystem is attached.

### Clock

```csharp
protected SimulationClock Clock { get; }
```

Shortcut for [`GameContext.Clock`](/reference/smoke-hosting/gamecontext/). Throws before the subsystem is attached.

## Methods

### OnRegisterServices(GameServiceRegistry)

```csharp
protected virtual void OnRegisterServices(GameServiceRegistry services)
```

Publish borrowed roles of the selected subsystem before the registry freezes. Resolve dependencies and acquire disposable resources in OnInitialize instead.

### OnInitialize()

```csharp
protected virtual void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

### OnInitializeAsync(CancellationToken)

```csharp
protected virtual ValueTask OnInitializeAsync(CancellationToken cancellationToken)
```

Used instead of [`GameSubsystem.OnInitialize`](/reference/smoke-hosting/gamesubsystem/) when the host initializes asynchronously. The default implementation calls OnInitialize.

### OnFixedUpdate(in FixedStepContext)

```csharp
protected virtual void OnFixedUpdate(in FixedStepContext step)
```

Override for deterministic simulation. Runs zero or more times per frame with a constant step, and not while paused.

### OnUpdate(in FrameStepContext)

```csharp
protected virtual void OnUpdate(in FrameStepContext frame)
```

Override for per-frame work. Runs once per frame after all fixed steps, even while the simulation is paused.

### OnLateUpdate(in FrameStepContext)

```csharp
protected virtual void OnLateUpdate(in FrameStepContext frame)
```

Override for work that depends on the frame's final state, such as cameras. Runs once per frame after every OnUpdate, even while paused.

### OnShutdown()

```csharp
protected virtual void OnShutdown()
```

Override to release resources. Runs once, in reverse initialization order, and also after a failed [`GameSubsystem.OnInitialize`](/reference/smoke-hosting/gamesubsystem/).

### OnShutdownAsync(CancellationToken)

```csharp
protected virtual ValueTask OnShutdownAsync(CancellationToken cancellationToken)
```

Used instead of [`GameSubsystem.OnShutdown`](/reference/smoke-hosting/gamesubsystem/) when the host is disposed asynchronously. The default implementation calls OnShutdown.

Signatures without a description:

```csharp
public void Dispose()
public ValueTask DisposeAsync()
```

## Related types

[`SimulationClock`](/reference/smoke-core/simulationclock/), [`FixedStepContext`](/reference/smoke-hosting/fixedstepcontext/), [`FrameStepContext`](/reference/smoke-hosting/framestepcontext/), [`GameContext`](/reference/smoke-hosting/gamecontext/), [`GameEventBus`](/reference/smoke-hosting/gameeventbus/), [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/)
