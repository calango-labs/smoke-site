---
title: "CharacterBehaviorHost"
description: "Runs one base behavior and one action."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/CharacterBehaviorHost.cs)

Runs one base behavior and one action. Modules are supplied by composition before ticking.

```csharp
public sealed class CharacterBehaviorHost
```

## Constructors

```csharp
public CharacterBehaviorHost()
```

## Properties

```csharp
public ICharacterBehavior? Behavior { get; set; }
public ICharacterAction? Action { get; }
```

## Methods

```csharp
public bool TryStart(ICharacterAction next, ref CharacterTickContext context)
public void Tick(ref CharacterTickContext context)
public void Stop(ref CharacterTickContext context, bool interrupted = true)
```

## Related types

[`CharacterTickContext`](/reference/smoke-characters/charactertickcontext/), [`ICharacterAction`](/reference/smoke-characters/icharacteraction/), [`ICharacterBehavior`](/reference/smoke-characters/icharacterbehavior/)
