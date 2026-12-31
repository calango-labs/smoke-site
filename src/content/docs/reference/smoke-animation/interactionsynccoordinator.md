---
title: "InteractionSyncCoordinator"
description: "Allocation-free multi-participant interaction synchronizer built on SyncGroupClock."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/InteractionSyncCoordinator.cs)

Allocation-free multi-participant interaction synchronizer built on [`SyncGroupClock`](/reference/smoke-animation/syncgroupclock/). Maps participants with different clip durations onto a single authoritative canonical phase clock so their contact markers align at the exact same canonical phase, firing each contact event once per expected cycle across boundary hits, cycle wraps, large delta jumps, pause/resume, participant removal, and pre-contact cancellation.

```csharp
public sealed class InteractionSyncCoordinator
```

## Constructors

```csharp
public InteractionSyncCoordinator(InteractionClockAuthority authority = InteractionClockAuthority.LeaderDuration, float canonicalContactPhase = 0.5, bool loop = false, float explicitDurationSeconds = 1)
```

## Properties

```csharp
public InteractionSyncState State { get; }
public float Phase { get; }
public long CycleIndex { get; }
public int ParticipantCount { get; }
public int TotalContactsEmitted { get; }
```

## Methods

### RemoveParticipant(ulong, bool)

```csharp
public bool RemoveParticipant(ulong participantId, bool cancelIfBelowTwo = true)
```

Removes a participant. If fewer than 1 participant remains while running/paused, cancels the sync cleanly.

### Clear()

```csharp
public void Clear()
```

Clears all participants and resets coordinator state to [`InteractionSyncState.Idle`](/reference/smoke-animation/interactionsyncstate/) for reuse.

### StepWithMarkers(float, ReadOnlySpan&lt;float>, Span&lt;SyncMarkerEvent>)

```csharp
public int StepWithMarkers(float deltaSeconds, ReadOnlySpan<float> canonicalMarkers, Span<SyncMarkerEvent> outMarkers)
```

Advances a synchronized interaction by `deltaSeconds` and writes every caller-supplied canonical phase marker in `canonicalMarkers` crossed during this step into `outMarkers` (in input order per cycle, dropping excess events when the buffer fills).

### Step(float, Span&lt;SyncContactEvent>)

```csharp
public int Step(float deltaSeconds, Span<SyncContactEvent> outContacts)
```

Advances the authoritative clock by `deltaSeconds` and writes any triggered [`SyncContactEvent`](/reference/smoke-animation/synccontactevent/)s (at most one per cycle) into `outContacts`. Excess contacts are counted but not written.

### SampleParticipants(Span&lt;SyncParticipantSample>)

```csharp
public int SampleParticipants(Span<SyncParticipantSample> destination)
```

Samples each active participant's local clip time aligned so that all participants reach their respective [`SyncParticipantConfig.ContactTimeSeconds`](/reference/smoke-animation/syncparticipantconfig/) at the exact same canonical contact phase.

Signatures without a description:

```csharp
public bool AddParticipant(in SyncParticipantConfig config)
public void Start(float initialPhase = 0)
public void Pause()
public void Resume()
public void Cancel()
```

## Related types

[`InteractionClockAuthority`](/reference/smoke-animation/interactionclockauthority/), [`InteractionSyncState`](/reference/smoke-animation/interactionsyncstate/), [`SyncContactEvent`](/reference/smoke-animation/synccontactevent/), [`SyncMarkerEvent`](/reference/smoke-animation/syncmarkerevent/), [`SyncParticipantConfig`](/reference/smoke-animation/syncparticipantconfig/), [`SyncParticipantSample`](/reference/smoke-animation/syncparticipantsample/)
