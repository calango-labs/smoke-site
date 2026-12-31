---
title: "GameContext"
description: "Shared runtime context injected into every GameSubsystem attached to a GameHost."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/GameSubsystem.cs)

Shared runtime context injected into every [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/) attached to a [`GameHost`](/reference/smoke-hosting/gamehost/).

```csharp
public sealed class GameContext
```

## Properties

### Services

```csharp
public GameServiceRegistry Services { get; }
```

Services shared by the subsystems of the host. Registration closes before initialization.

### Events

```csharp
public GameEventBus Events { get; }
```

Events shared by the subsystems of the host. Cleared at the end of every frame.

### Clock

```csharp
public SimulationClock Clock { get; }
```

The clock that drives fixed steps and pausing.

## Related types

[`SimulationClock`](/reference/smoke-core/simulationclock/), [`GameEventBus`](/reference/smoke-hosting/gameeventbus/), [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/)
