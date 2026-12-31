---
title: "ActiveRagdollState"
description: "Lifecycle phase of a pooled active ragdoll slot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/RagdollReactionPool.cs)

Lifecycle phase of a pooled active ragdoll slot.

```csharp
public enum ActiveRagdollState : byte
```

## Values

- `Inactive = 0`
- `PhysicalHitReaction = 1`
- `StumbleToDeath = 2`
- `FallingBrace = 3`
- `SettledForGetUp = 4`
- `BlendingToAnimation = 5`
- `Limp = 6`
