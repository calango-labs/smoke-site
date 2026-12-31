---
title: "SimulationEventId"
description: "Stable identifier of a scheduled simulation event, preserved across snapshot and restore."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationEventScheduler.cs)

Stable identifier of a scheduled simulation event, preserved across snapshot and restore.

```csharp
public readonly struct SimulationEventId : IEquatable<SimulationEventId>, IComparable<SimulationEventId>
```

## Constructors

```csharp
public SimulationEventId(ulong value)
```

## Properties

```csharp
public static SimulationEventId None { get; }
public ulong Value { get; }
public bool IsValid { get; }
```

## Methods

```csharp
public int CompareTo(SimulationEventId other)
```

## Operators

```csharp
public static bool operator ==(SimulationEventId left, SimulationEventId right)
public static bool operator !=(SimulationEventId left, SimulationEventId right)
public static bool operator <(SimulationEventId left, SimulationEventId right)
public static bool operator <=(SimulationEventId left, SimulationEventId right)
public static bool operator >(SimulationEventId left, SimulationEventId right)
public static bool operator >=(SimulationEventId left, SimulationEventId right)
```
