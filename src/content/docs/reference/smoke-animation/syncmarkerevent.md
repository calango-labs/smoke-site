---
title: "SyncMarkerEvent"
description: "Temporal marker event emitted once when the authoritative clock crosses a caller-supplied canonical phase."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/InteractionSyncCoordinator.cs)

Temporal marker event emitted once when the authoritative clock crosses a caller-supplied canonical phase.

```csharp
public readonly struct SyncMarkerEvent : IEquatable<SyncMarkerEvent>
```

## Constructors

### SyncMarkerEvent(long, int, float, int)

```csharp
public SyncMarkerEvent(long CycleIndex, int MarkerIndex, float CanonicalPhase, int ActiveParticipantCount)
```

Temporal marker event emitted once when the authoritative clock crosses a caller-supplied canonical phase.

## Properties

```csharp
public long CycleIndex { get; init; }
public int MarkerIndex { get; init; }
public float CanonicalPhase { get; init; }
public int ActiveParticipantCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(SyncMarkerEvent left, SyncMarkerEvent right)
public static bool operator ==(SyncMarkerEvent left, SyncMarkerEvent right)
```
