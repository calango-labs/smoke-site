---
title: "GameHost"
description: "Core gameplay host orchestrating services, zero-allocation events, fixed-step simulation, and ordered GameSubsystem execution."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameHost.cs)

Core gameplay host orchestrating services, zero-allocation events, fixed-step simulation, and ordered [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/) execution. Can be constructed via [`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/) or subclassed (EF Core `DbContext` style) by overriding [`GameHost.OnConfiguring`](/reference/smoke-hosting/gamehost/) and [`GameHost.ShouldPauseSimulation`](/reference/smoke-hosting/gamehost/).

```csharp
public class GameHost : IDisposable, IAsyncDisposable
```

## Constructors

### GameHost()

```csharp
protected GameHost()
```

Creates a subclassable [`GameHost`](/reference/smoke-hosting/gamehost/) whose configuration is supplied in [`GameHost.OnConfiguring`](/reference/smoke-hosting/gamehost/).

## Properties

```csharp
public bool IsInitialized { get; }
public ulong FrameIndex { get; }
public GameContext Context { get; }
public GameServiceRegistry Services { get; }
public GameEventBus Events { get; }
public SimulationClock Clock { get; }
public ReadOnlySpan<GameSubsystem> Subsystems { get; }
public ReadOnlySpan<ISaveParticipant> SaveParticipants { get; }
```

## Methods

### OnConfiguring(GameHostBuilder)

```csharp
protected virtual void OnConfiguring(GameHostBuilder builder)
```

Override in a derived game host to register default modules, services, and provider overrides before [`GameHost.Initialize`](/reference/smoke-hosting/gamehost/) freezes the service registry.

### ShouldPauseSimulation()

```csharp
protected virtual bool ShouldPauseSimulation()
```

Override to control whether simulation (fixed-step updates) should pause for the current frame.

### OnInitialized()

```csharp
protected virtual void OnInitialized()
```

Optional hook called after all subsystems have initialized.

### OnShuttingDown()

```csharp
protected virtual void OnShuttingDown()
```

Optional hook called before subsystems are shut down.

### Initialize()

```csharp
public void Initialize()
```

Finalizes configuration, attaches subsystems, registers their services, freezes the registry and initializes all subsystems in order.

### InitializeAsync(CancellationToken)

```csharp
public ValueTask InitializeAsync(CancellationToken cancellationToken = default)
```

Asynchronously initializes the host and all registered subsystems in order.

### RegisterSaveParticipants(SaveArchiveBase)

```csharp
public void RegisterSaveParticipants(SaveArchiveBase archive)
```

Registers every discovered [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/) (from subsystems and [`GameHostBuilder.AddSaveParticipant`](/reference/smoke-hosting/gamehostbuilder/) contributors) onto `archive`.

### RenderFrame(in RenderStepContext)

```csharp
public void RenderFrame(in RenderStepContext context)
```

Executes every enabled [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/) in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

### StepFrame(double, bool?)

```csharp
public SimulationFrameStep StepFrame(double rawDeltaSeconds, bool? pauseOverride = null)
```

Advances the host by one frame: runs 0..N fixed-step updates, one variable update, one late update, and clears per-frame events. Allocates nothing once event channels are warmed up.

### TryGetSubsystem&lt;T>(out T?)

```csharp
public bool TryGetSubsystem<T>(out T? subsystem) where T : GameSubsystem
```

Finds the first registered subsystem assignable to `T` without allocating.

### GetRequiredSubsystem&lt;T>()

```csharp
public T GetRequiredSubsystem<T>() where T : GameSubsystem
```

Returns the first registered subsystem assignable to `T` or throws.

Signatures without a description:

```csharp
public void ReleaseRendererResources()
public void Dispose()
public ValueTask DisposeAsync()
```

## Related types

[`SimulationClock`](/reference/smoke-core/simulationclock/), [`SimulationFrameStep`](/reference/smoke-core/simulationframestep/), [`GameContext`](/reference/smoke-hosting/gamecontext/), [`GameEventBus`](/reference/smoke-hosting/gameeventbus/), [`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/), [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/), [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/), [`SaveArchiveBase`](/reference/smoke-persistence/savearchivebase/)
