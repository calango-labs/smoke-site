---
title: "PhysicsStepSubsystem"
description: "Public class in Smoke.Hosting."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/PhysicsModule.cs)

```csharp
public sealed class PhysicsStepSubsystem : GameSubsystem, IDisposable, IAsyncDisposable
```

## Constructors

```csharp
public PhysicsStepSubsystem()
```

## Properties

```csharp
public ulong StepCount { get; }
```

## Methods

### OnInitialize()

```csharp
protected override void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

### OnShutdown()

```csharp
protected override void OnShutdown()
```

Override to release resources. Runs once, in reverse initialization order, and also after a failed [`GameSubsystem.OnInitialize`](/reference/smoke-hosting/gamesubsystem/).

### OnFixedUpdate(in FixedStepContext)

```csharp
protected override void OnFixedUpdate(in FixedStepContext step)
```

Override for deterministic simulation. Runs zero or more times per frame with a constant step, and not while paused.

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `ExecutionOrder`, `IsEnabled`

## Related types

[`FixedStepContext`](/reference/smoke-hosting/fixedstepcontext/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/)
