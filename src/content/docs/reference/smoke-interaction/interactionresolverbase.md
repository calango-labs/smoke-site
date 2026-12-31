---
title: "InteractionResolverBase"
description: "Extensible, zero-allocation proximity and look-alignment interaction resolver."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Interaction/InteractionResolverBase.cs)

Extensible, zero-allocation proximity and look-alignment interaction resolver. Games subclass to override eligibility ([`InteractionResolverBase.CanConsider`](/reference/smoke-interaction/interactionresolverbase/)) or scoring ([`InteractionResolverBase.ScoreCandidate`](/reference/smoke-interaction/interactionresolverbase/)).

```csharp
public class InteractionResolverBase
```

## Constructors

```csharp
public InteractionResolverBase()
```

## Properties

### LookAlignmentWeight

```csharp
public float LookAlignmentWeight { get; set; }
```

Weight applied to look-direction alignment (dot product in \[-1, 1\]).

### PriorityWeight

```csharp
public float PriorityWeight { get; set; }
```

Weight applied to [`IInteractableTarget.InteractionPriority`](/reference/smoke-interaction/iinteractabletarget/).

## Methods

### FindBest&lt;TTarget>(in InteractionQuery, ReadOnlySpan&lt;TTarget>)

```csharp
public int FindBest<TTarget>(in InteractionQuery query, ReadOnlySpan<TTarget> candidates) where TTarget : IInteractableTarget
```

Returns the index of the highest-scoring interactable in `candidates`, or -1 if none qualify.

Signatures without a description:

```csharp
protected virtual float ComputeDistanceSquared(Vector3 origin, Vector3 target)
protected virtual bool CanConsider(in InteractionQuery query, Vector3 position, float radius, bool canInteract)
protected virtual float ScoreCandidate(in InteractionQuery query, Vector3 position, float radius, int priority, float distanceSquared)
```

## Related types

[`InteractionQuery`](/reference/smoke-interaction/interactionquery/)
