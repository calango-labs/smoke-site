---
title: "ObservationMemoryEntry"
description: "Snapshot of the last actually observed information for a given source and opaque category."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/ObservationMemory.cs)

Snapshot of the last actually observed information for a given source and opaque category.

```csharp
public readonly struct ObservationMemoryEntry : IEquatable<ObservationMemoryEntry>
```

## Constructors

### ObservationMemoryEntry(ulong, int, Vector3, SimulationTime, SimulationTime, float, int)

```csharp
public ObservationMemoryEntry(ulong SourceId, int Category, Vector3 LastObservedPosition, SimulationTime ObservedAt, SimulationTime ExpiresAt, float Strength, int PayloadTag = 0)
```

Snapshot of the last actually observed information for a given source and opaque category.

## Properties

```csharp
public ulong SourceId { get; init; }
public int Category { get; init; }
public Vector3 LastObservedPosition { get; init; }
public SimulationTime ObservedAt { get; init; }
public SimulationTime ExpiresAt { get; init; }
public float Strength { get; init; }
public int PayloadTag { get; init; }
```

## Methods

### GetAge(SimulationTime)

```csharp
public SimulationTime GetAge(SimulationTime currentTime)
```

Returns the exact age of this observation relative to `currentTime`.

Signatures without a description:

```csharp
public bool IsExpiredAt(SimulationTime currentTime)
```

## Operators

```csharp
public static bool operator !=(ObservationMemoryEntry left, ObservationMemoryEntry right)
public static bool operator ==(ObservationMemoryEntry left, ObservationMemoryEntry right)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/)
