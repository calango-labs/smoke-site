---
title: "SyncContactEvent"
description: "Contact event emitted exactly once per expected cycle when the authoritative clock crosses the contact marker."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/InteractionSyncCoordinator.cs)

Contact event emitted exactly once per expected cycle when the authoritative clock crosses the contact marker.

```csharp
public readonly struct SyncContactEvent : IEquatable<SyncContactEvent>
```

## Constructors

### SyncContactEvent(long, float, int)

```csharp
public SyncContactEvent(long CycleIndex, float CanonicalContactPhase, int ActiveParticipantCount)
```

Contact event emitted exactly once per expected cycle when the authoritative clock crosses the contact marker.

## Properties

```csharp
public long CycleIndex { get; init; }
public float CanonicalContactPhase { get; init; }
public int ActiveParticipantCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(SyncContactEvent left, SyncContactEvent right)
public static bool operator ==(SyncContactEvent left, SyncContactEvent right)
```
