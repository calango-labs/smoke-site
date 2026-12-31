---
title: "IInteractableTarget"
description: "Spatial interactable candidate evaluated by InteractionResolverBase."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Interaction/InteractionResolverBase.cs)

Spatial interactable candidate evaluated by [`InteractionResolverBase`](/reference/smoke-interaction/interactionresolverbase/).

```csharp
public interface IInteractableTarget
```

## Properties

```csharp
Vector3 InteractionPosition { get; }
float InteractionRadius { get; }
int InteractionPriority { get; }
bool CanInteract { get; }
```
