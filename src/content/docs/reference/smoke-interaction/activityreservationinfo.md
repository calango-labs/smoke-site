---
title: "ActivityReservationInfo"
description: "Current details of an active or pending reservation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Interaction/ActivityOpportunityRegistry.cs)

Current details of an active or pending reservation.

```csharp
public readonly struct ActivityReservationInfo : IEquatable<ActivityReservationInfo>
```

## Constructors

### ActivityReservationInfo(ActivityReservationId, ActivityOpportunityId, int, int, long, ActivityPose, ActivityReservationState)

```csharp
public ActivityReservationInfo(ActivityReservationId ReservationId, ActivityOpportunityId OpportunityId, int SlotIndex, int OwnerTag, long AgentId, ActivityPose Pose, ActivityReservationState State)
```

Current details of an active or pending reservation.

## Properties

```csharp
public ActivityReservationId ReservationId { get; init; }
public ActivityOpportunityId OpportunityId { get; init; }
public int SlotIndex { get; init; }
public int OwnerTag { get; init; }
public long AgentId { get; init; }
public ActivityPose Pose { get; init; }
public ActivityReservationState State { get; init; }
```

## Operators

```csharp
public static bool operator !=(ActivityReservationInfo left, ActivityReservationInfo right)
public static bool operator ==(ActivityReservationInfo left, ActivityReservationInfo right)
```

## Related types

[`ActivityOpportunityId`](/reference/smoke-interaction/activityopportunityid/), [`ActivityPose`](/reference/smoke-interaction/activitypose/), [`ActivityReservationId`](/reference/smoke-interaction/activityreservationid/), [`ActivityReservationState`](/reference/smoke-interaction/activityreservationstate/)
