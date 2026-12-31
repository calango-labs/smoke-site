---
title: "WeatherSubsystem"
description: "Steps the selected IWeatherController on fixed simulation updates and persists its state through ISaveParticipant."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherModule.cs)

Steps the selected [`IWeatherController`](/reference/smoke-world/iweathercontroller/) on fixed simulation updates and persists its state through [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/).

```csharp
public sealed class WeatherSubsystem : GameSubsystem, IDisposable, IAsyncDisposable, ISaveParticipant
```

## Constructors

### WeatherSubsystem(WeatherOptions)

```csharp
public WeatherSubsystem(WeatherOptions options)
```

Steps the selected [`IWeatherController`](/reference/smoke-world/iweathercontroller/) on fixed simulation updates and persists its state through [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/).

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Lower values run earlier in every phase. Ties preserve registration order.

### SectionId

```csharp
public string SectionId { get; }
```

Stable identifier used to match this section on load (e.g., "player.inventory", "world.chunks").

### SchemaVersion

```csharp
public uint SchemaVersion { get; }
```

Schema version of this section's binary payload.

Signatures without a description:

```csharp
public bool TimeLocked { get; set; }
public float LockedHour { get; set; }
```

## Methods

### OnRegisterServices(GameServiceRegistry)

```csharp
protected override void OnRegisterServices(GameServiceRegistry services)
```

Publish borrowed roles of the selected subsystem before the registry freezes. Resolve dependencies and acquire disposable resources in OnInitialize instead.

### OnInitialize()

```csharp
protected override void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

### OnFixedUpdate(in FixedStepContext)

```csharp
protected override void OnFixedUpdate(in FixedStepContext step)
```

Override for deterministic simulation. Runs zero or more times per frame with a constant step, and not while paused.

Signatures without a description:

```csharp
public void SetTimeLock(bool locked, float? lockedHour = null)
public void WriteState(BinaryWriter writer)
public void ReadState(BinaryReader reader, uint schemaVersion)
```

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`FixedStepContext`](/reference/smoke-hosting/fixedstepcontext/), [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/), [`WeatherOptions`](/reference/smoke-world/weatheroptions/)
