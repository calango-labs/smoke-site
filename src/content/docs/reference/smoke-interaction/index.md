---
title: Smoke.Interaction
description: "Public types in Smoke.Interaction: 11."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`ActivityOpportunityId`](/reference/smoke-interaction/activityopportunityid/) (struct): Generational handle identifying a registered opportunity in an ActivityOpportunityRegistry.
- [`ActivityOpportunityRegistry`](/reference/smoke-interaction/activityopportunityregistry/) (class): Opt-in, single-threaded registry of limited-capacity 3D activity opportunities and generational slot reservations.
- [`ActivityPose`](/reference/smoke-interaction/activitypose/) (struct): Position and unit orientation of an activity slot in 3D space.
- [`ActivityReservationId`](/reference/smoke-interaction/activityreservationid/) (struct): Generational handle identifying a single slot reservation in an ActivityOpportunityRegistry.
- [`ActivityReservationInfo`](/reference/smoke-interaction/activityreservationinfo/) (struct): Current details of an active or pending reservation.
- [`ActivityReservationState`](/reference/smoke-interaction/activityreservationstate/) (enum): Lifecycle state of a slot reservation.
- [`ActivitySlotCandidate`](/reference/smoke-interaction/activityslotcandidate/) (struct): Snapshot of an available activity slot returned by ActivityOpportunityRegistry queries.
- [`IInteractableTarget`](/reference/smoke-interaction/iinteractabletarget/) (interface): Spatial interactable candidate evaluated by InteractionResolverBase.
- [`InteractionQuery`](/reference/smoke-interaction/interactionquery/) (struct): Player or agent spatial query for selecting the best nearby interactable.
- [`InteractionResolverBase`](/reference/smoke-interaction/interactionresolverbase/) (class): Extensible, zero-allocation proximity and look-alignment interaction resolver.
- [`OrderedInteraction`](/reference/smoke-interaction/orderedinteraction/) (class): Selects the first action that offers a prompt for the current context.
