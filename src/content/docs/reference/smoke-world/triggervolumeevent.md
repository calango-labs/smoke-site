---
title: "TriggerVolumeEvent"
description: "Value-type event published to GameEventBus when a trigger volume changes state."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WorldSequenceRunner.cs)

Value-type event published to [`GameEventBus`](/reference/smoke-hosting/gameeventbus/) when a trigger volume changes state.

```csharp
public readonly struct TriggerVolumeEvent : IEquatable<TriggerVolumeEvent>
```

## Constructors

### TriggerVolumeEvent(int, TriggerEdgeKind, SimulationTime)

```csharp
public TriggerVolumeEvent(int TriggerId, TriggerEdgeKind Edge, SimulationTime Time)
```

Value-type event published to [`GameEventBus`](/reference/smoke-hosting/gameeventbus/) when a trigger volume changes state.

## Properties

```csharp
public int TriggerId { get; init; }
public TriggerEdgeKind Edge { get; init; }
public SimulationTime Time { get; init; }
```

## Operators

```csharp
public static bool operator !=(TriggerVolumeEvent left, TriggerVolumeEvent right)
public static bool operator ==(TriggerVolumeEvent left, TriggerVolumeEvent right)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`TriggerEdgeKind`](/reference/smoke-world/triggeredgekind/)
