---
title: "ICharacterAction"
description: "Public interface in Smoke.Characters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/CharacterBehaviorHost.cs)

```csharp
public interface ICharacterAction
```

## Properties

```csharp
int Priority { get; }
bool CanInterrupt { get; }
uint OwnedTriggers { get; }
```

## Methods

```csharp
void Enter(ref CharacterTickContext context)
bool Tick(ref CharacterTickContext context)
void Exit(ref CharacterTickContext context, bool interrupted)
```

## Related types

[`CharacterTickContext`](/reference/smoke-characters/charactertickcontext/)
