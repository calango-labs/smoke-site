---
title: "SyncParticipantConfig"
description: "Descriptor for a participant participating in a synchronized animated interaction."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/InteractionSyncCoordinator.cs)

Descriptor for a participant participating in a synchronized animated interaction.

```csharp
public readonly struct SyncParticipantConfig : IEquatable<SyncParticipantConfig>
```

## Constructors

### SyncParticipantConfig(ulong, float, float)

```csharp
public SyncParticipantConfig(ulong ParticipantId, float ClipDurationSeconds, float ContactTimeSeconds)
```

Descriptor for a participant participating in a synchronized animated interaction.

## Properties

```csharp
public ulong ParticipantId { get; init; }
public float ClipDurationSeconds { get; init; }
public float ContactTimeSeconds { get; init; }
```

## Operators

```csharp
public static bool operator !=(SyncParticipantConfig left, SyncParticipantConfig right)
public static bool operator ==(SyncParticipantConfig left, SyncParticipantConfig right)
```
