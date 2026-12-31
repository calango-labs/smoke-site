---
title: "ActivitySlotCandidate"
description: "Snapshot of an available activity slot returned by ActivityOpportunityRegistry queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Interaction/ActivityOpportunityRegistry.cs)

Snapshot of an available activity slot returned by [`ActivityOpportunityRegistry`](/reference/smoke-interaction/activityopportunityregistry/) queries. Implements [`IInteractableTarget`](/reference/smoke-interaction/iinteractabletarget/) so callers can evaluate candidates with [`InteractionResolverBase`](/reference/smoke-interaction/interactionresolverbase/) or custom utility rules.

```csharp
public readonly struct ActivitySlotCandidate : IInteractableTarget, IEquatable<ActivitySlotCandidate>
```

## Constructors

### ActivitySlotCandidate(ActivityOpportunityId, int, ActivityPose, int, float, int, int, int)

```csharp
public ActivitySlotCandidate(ActivityOpportunityId OpportunityId, int SlotIndex, ActivityPose Pose, int OwnerTag, float InteractionRadius, int InteractionPriority, int AvailableCapacity, int TotalCapacity)
```

Snapshot of an available activity slot returned by [`ActivityOpportunityRegistry`](/reference/smoke-interaction/activityopportunityregistry/) queries. Implements [`IInteractableTarget`](/reference/smoke-interaction/iinteractabletarget/) so callers can evaluate candidates with [`InteractionResolverBase`](/reference/smoke-interaction/interactionresolverbase/) or custom utility rules.

## Properties

```csharp
public ActivityOpportunityId OpportunityId { get; init; }
public int SlotIndex { get; init; }
public ActivityPose Pose { get; init; }
public int OwnerTag { get; init; }
public float InteractionRadius { get; init; }
public int InteractionPriority { get; init; }
public int AvailableCapacity { get; init; }
public int TotalCapacity { get; init; }
public Vector3 InteractionPosition { get; }
public bool CanInteract { get; }
```

## Operators

```csharp
public static bool operator !=(ActivitySlotCandidate left, ActivitySlotCandidate right)
public static bool operator ==(ActivitySlotCandidate left, ActivitySlotCandidate right)
```

## Related types

[`ActivityOpportunityId`](/reference/smoke-interaction/activityopportunityid/), [`ActivityPose`](/reference/smoke-interaction/activitypose/), [`IInteractableTarget`](/reference/smoke-interaction/iinteractabletarget/)
