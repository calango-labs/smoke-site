---
title: "ActivityOpportunityRegistry"
description: "Opt-in, single-threaded registry of limited-capacity 3D activity opportunities and generational slot reservations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Interaction/ActivityOpportunityRegistry.cs)

Opt-in, single-threaded registry of limited-capacity 3D activity opportunities and generational slot reservations. Keeps eligibility, utility scoring, duration, navigation, animation, and game-specific rules in the caller.

```csharp
public sealed class ActivityOpportunityRegistry
```

## Constructors

```csharp
public ActivityOpportunityRegistry(int initialCapacity = 16)
```

## Properties

```csharp
public int OpportunityCount { get; }
public int TotalSlotCount { get; }
public int ReservedSlotCount { get; }
public int ActiveSlotCount { get; }
public int OccupiedSlotCount { get; }
```

## Methods

### RegisterOpportunity(ReadOnlySpan&lt;ActivityPose>, int, float, int, bool)

```csharp
public ActivityOpportunityId RegisterOpportunity(ReadOnlySpan<ActivityPose> slotPoses, int ownerTag = 0, float interactionRadius = 1, int priority = 0, bool enabled = true)
```

Registers an opportunity with one oriented pose per slot.

### RegisterOpportunity(ActivityPose, int, int, float, int, bool)

```csharp
public ActivityOpportunityId RegisterOpportunity(ActivityPose pose, int capacity = 1, int ownerTag = 0, float interactionRadius = 1, int priority = 0, bool enabled = true)
```

Registers an opportunity with `capacity` slots sharing `pose`.

### RemoveOpportunity(ActivityOpportunityId)

```csharp
public bool RemoveOpportunity(ActivityOpportunityId opportunityId)
```

Removes an opportunity, releasing and invalidating all of its reservations.

### RemoveOpportunity(ActivityOpportunityId, Span&lt;ActivityReservationInfo>)

```csharp
public int RemoveOpportunity(ActivityOpportunityId opportunityId, Span<ActivityReservationInfo> releasedReservations)
```

Removes an opportunity, releasing and invalidating all of its reservations, and writes up to `releasedReservations`.Length released entries into `releasedReservations`. All reservations on the opportunity are released even if the buffer is smaller than the occupied count.

- Returns: The number of reservations written to `releasedReservations`, or -1 if the opportunity was not found.

### IsValid(ActivityOpportunityId)

```csharp
public bool IsValid(ActivityOpportunityId opportunityId)
```

Returns `true` if `opportunityId` refers to a currently registered opportunity.

### TrySetEnabled(ActivityOpportunityId, bool)

```csharp
public bool TrySetEnabled(ActivityOpportunityId opportunityId, bool enabled)
```

Enables or disables new reservations on an existing opportunity without cancelling current reservations.

### TrySetExpiration(ActivityOpportunityId, SimulationTime)

```csharp
public bool TrySetExpiration(ActivityOpportunityId opportunityId, SimulationTime expiresAt)
```

Sets an explicit expiration timestamp for a temporary contextual opportunity window. Because the registry owns no implicit clock, callers using timed windows must call [`ActivityOpportunityRegistry.PruneExpired`](/reference/smoke-interaction/activityopportunityregistry/) with the current [`SimulationTime`](/reference/smoke-core/simulationtime/) before querying or acquiring.

### TrySetSingleUse(ActivityOpportunityId, bool)

```csharp
public bool TrySetSingleUse(ActivityOpportunityId opportunityId, bool singleUse)
```

Marks an opportunity as single-use so completing a reservation automatically consumes and removes it.

### IsExpired(ActivityOpportunityId, SimulationTime)

```csharp
public bool IsExpired(ActivityOpportunityId opportunityId, SimulationTime currentTime)
```

Returns `true` if `opportunityId` is invalid or has reached its expiration timestamp.

### PruneExpired(SimulationTime)

```csharp
public int PruneExpired(SimulationTime currentTime)
```

Deterministically removes all opportunities whose expiration timestamp is at or before `currentTime`, releasing any active or pending reservations and invalidating their handles.

### TryUpdateSlotPose(ActivityOpportunityId, int, ActivityPose)

```csharp
public bool TryUpdateSlotPose(ActivityOpportunityId opportunityId, int slotIndex, ActivityPose pose)
```

Updates the position and orientation of a slot on a registered opportunity.

### TryGetSlotPose(ActivityOpportunityId, int, out ActivityPose)

```csharp
public bool TryGetSlotPose(ActivityOpportunityId opportunityId, int slotIndex, out ActivityPose pose)
```

Reads the current position and orientation of a slot on a registered opportunity.

### TryGetOpportunityCapacity(ActivityOpportunityId, out int, out int)

```csharp
public bool TryGetOpportunityCapacity(ActivityOpportunityId opportunityId, out int availableSlots, out int totalSlots)
```

Reads the available and total slot capacity of a registered opportunity.

### QueryAvailableSlots(Span&lt;ActivitySlotCandidate>)

```csharp
public int QueryAvailableSlots(Span<ActivitySlotCandidate> destination)
```

Writes currently available slots across all enabled opportunities into `destination` in deterministic registration and slot order without allocating.

### QueryAvailableSlots(ActivityOpportunityId, Span&lt;ActivitySlotCandidate>)

```csharp
public int QueryAvailableSlots(ActivityOpportunityId opportunityId, Span<ActivitySlotCandidate> destination)
```

Writes currently available slots for a single enabled opportunity into `destination` in deterministic slot order without allocating.

### TryAcquire(ActivityOpportunityId, long, out ActivityReservationId, out ActivityPose, int?)

```csharp
public bool TryAcquire(ActivityOpportunityId opportunityId, long agentId, out ActivityReservationId reservationId, out ActivityPose pose, int? preferredSlotIndex = null)
```

Attempts to reserve an available slot on `opportunityId` for `agentId`. When `preferredSlotIndex` is specified, only that exact slot is considered.

### TryStart(ActivityReservationId)

```csharp
public bool TryStart(ActivityReservationId reservationId)
```

Transitions a valid reservation from [`ActivityReservationState.Reserved`](/reference/smoke-interaction/activityreservationstate/) to [`ActivityReservationState.Active`](/reference/smoke-interaction/activityreservationstate/).

### TryComplete(ActivityReservationId)

```csharp
public bool TryComplete(ActivityReservationId reservationId)
```

Completes an [`ActivityReservationState.Active`](/reference/smoke-interaction/activityreservationstate/) reservation and releases its slot.

### TryCancel(ActivityReservationId)

```csharp
public bool TryCancel(ActivityReservationId reservationId)
```

Cancels a valid reservation (pending or active) and immediately releases its slot.

### TryInterrupt(ActivityReservationId)

```csharp
public bool TryInterrupt(ActivityReservationId reservationId)
```

Interrupts a valid reservation (pending or active) and guarantees its slot is released.

### TryFailRoute(ActivityReservationId)

```csharp
public bool TryFailRoute(ActivityReservationId reservationId)
```

Releases a [`ActivityReservationState.Reserved`](/reference/smoke-interaction/activityreservationstate/) slot after a navigation or approach route failure.

### TryRelease(ActivityReservationId)

```csharp
public bool TryRelease(ActivityReservationId reservationId)
```

Releases a valid reservation in any occupied state and invalidates its handle.

### ReleaseAllForAgent(long)

```csharp
public int ReleaseAllForAgent(long agentId)
```

Releases all reservations (reserved or active) currently held by `agentId` across all opportunities.

### GetState(ActivityReservationId)

```csharp
public ActivityReservationState GetState(ActivityReservationId reservationId)
```

Returns the current lifecycle state of `reservationId`, or [`ActivityReservationState.None`](/reference/smoke-interaction/activityreservationstate/) if stale or invalid.

### TryGetReservation(ActivityReservationId, out ActivityReservationInfo)

```csharp
public bool TryGetReservation(ActivityReservationId reservationId, out ActivityReservationInfo info)
```

Reads current metadata for a valid reservation.

### Clear()

```csharp
public void Clear()
```

Removes all opportunities and invalidates all active and pending reservations.

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`ActivityOpportunityId`](/reference/smoke-interaction/activityopportunityid/), [`ActivityPose`](/reference/smoke-interaction/activitypose/), [`ActivityReservationId`](/reference/smoke-interaction/activityreservationid/), [`ActivityReservationInfo`](/reference/smoke-interaction/activityreservationinfo/), [`ActivityReservationState`](/reference/smoke-interaction/activityreservationstate/), [`ActivitySlotCandidate`](/reference/smoke-interaction/activityslotcandidate/)
