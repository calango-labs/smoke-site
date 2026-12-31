---
title: "SyncParticipantSample"
description: "Per-participant synchronized playback time computed from the authoritative SyncGroupClock."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/InteractionSyncCoordinator.cs)

Per-participant synchronized playback time computed from the authoritative [`SyncGroupClock`](/reference/smoke-animation/syncgroupclock/).

```csharp
public readonly struct SyncParticipantSample : IEquatable<SyncParticipantSample>
```

## Constructors

### SyncParticipantSample(ulong, float, float)

```csharp
public SyncParticipantSample(ulong ParticipantId, float ClipTimeSeconds, float CanonicalPhase)
```

Per-participant synchronized playback time computed from the authoritative [`SyncGroupClock`](/reference/smoke-animation/syncgroupclock/).

## Properties

```csharp
public ulong ParticipantId { get; init; }
public float ClipTimeSeconds { get; init; }
public float CanonicalPhase { get; init; }
```

## Operators

```csharp
public static bool operator !=(SyncParticipantSample left, SyncParticipantSample right)
public static bool operator ==(SyncParticipantSample left, SyncParticipantSample right)
```
