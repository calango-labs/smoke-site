---
title: "GameHostBuilder"
description: "Fluent builder for composing a GameHost with default framework services, game/provider overrides, ordered GameSubsystem instances, and IGameModule bundles."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameHostBuilder.cs)

Fluent builder for composing a [`GameHost`](/reference/smoke-hosting/gamehost/) with default framework services, game/provider overrides, ordered [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/) instances, and [`IGameModule`](/reference/smoke-hosting/igamemodule/) bundles.

```csharp
public sealed class GameHostBuilder : IDisposable
```

## Constructors

```csharp
public GameHostBuilder()
```

## Methods

### UseClock(SimulationClock)

```csharp
public GameHostBuilder UseClock(SimulationClock clock)
```

Uses an externally owned [`SimulationClock`](/reference/smoke-core/simulationclock/) instance (e.g., shared with a loop controller).

### UseOwned&lt;T>(T)

```csharp
public GameHostBuilder UseOwned<T>(T instance) where T : class, IDisposable
```

Transfers ownership to the host. Aliases are released once in reverse acquisition order.

### UseService&lt;TService>(TService)

```csharp
public GameHostBuilder UseService<TService>(TService instance) where TService : class
```

Registers a borrowed instance. Its caller retains ownership.

### TryUseDefaultService&lt;TService>(TService)

```csharp
public GameHostBuilder TryUseDefaultService<TService>(TService instance) where TService : class
```

Registers a default service only if no implementation is registered yet.

### AddContributor&lt;TContributor>(TContributor)

```csharp
public GameHostBuilder AddContributor<TContributor>(TContributor instance) where TContributor : class
```

Registers an ordered contributor implementation for `TContributor`.

### AddSaveParticipant(ISaveParticipant)

```csharp
public GameHostBuilder AddSaveParticipant(ISaveParticipant participant)
```

Registers a standalone [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/) discovered automatically by [`GameHost`](/reference/smoke-hosting/gamehost/).

### ReserveEvents&lt;TEvent>(int)

```csharp
public GameHostBuilder ReserveEvents<TEvent>(int initialCapacity = 16) where TEvent : struct
```

Pre-allocates an event channel so publishing that event type allocates nothing at runtime.

### AddSubsystem(GameSubsystem)

```csharp
public GameHostBuilder AddSubsystem(GameSubsystem subsystem)
```

Adds a subsystem to the host pipeline.

### TryAddSubsystem&lt;TBase>(TBase)

```csharp
public GameHostBuilder TryAddSubsystem<TBase>(TBase defaultSubsystem) where TBase : GameSubsystem
```

Registers a default subsystem only if no subsystem assignable to `TBase` has been registered yet. Never overwrites explicit game/provider registrations.

### ReplaceSubsystem&lt;TBase>(TBase)

```csharp
public GameHostBuilder ReplaceSubsystem<TBase>(TBase replacement) where TBase : GameSubsystem
```

Replaces the first registered subsystem assignable to `TBase` with `replacement`, or appends `replacement` if none was registered. Enables EF Core-style provider overrides of default framework subsystems.

### RemoveSubsystem&lt;TBase>()

```csharp
public GameHostBuilder RemoveSubsystem<TBase>() where TBase : GameSubsystem
```

Removes all registered subsystems assignable to `TBase`.

### AddModule(IGameModule)

```csharp
public GameHostBuilder AddModule(IGameModule module)
```

Applies a reusable [`IGameModule`](/reference/smoke-hosting/igamemodule/) to this builder.

### AddModule&lt;TModule>()

```csharp
public GameHostBuilder AddModule<TModule>() where TModule : IGameModule, new()
```

Instantiates and applies a parameterless [`IGameModule`](/reference/smoke-hosting/igamemodule/).

### Build()

```csharp
public GameHost Build()
```

Builds a standalone [`GameHost`](/reference/smoke-hosting/gamehost/) from the configured services and subsystems.

### Dispose()

```csharp
public void Dispose()
```

Releases owned registrations if standalone configuration ends without a host.

Signatures without a description:

```csharp
public GameHostBuilder UseFixedStep(double fixedStepSeconds = 0.016666666666666666, int maxCatchUpSteps = 5, double maxFrameDeltaSeconds = 0.25)
```

## Related types

[`SimulationClock`](/reference/smoke-core/simulationclock/), [`GameHost`](/reference/smoke-hosting/gamehost/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IGameModule`](/reference/smoke-hosting/igamemodule/), [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/)
