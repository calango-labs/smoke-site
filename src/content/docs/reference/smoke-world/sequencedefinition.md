---
title: "SequenceDefinition"
description: "Immutable consumer-authored sequence definition."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WorldSequenceRunner.cs)

Immutable consumer-authored sequence definition.

```csharp
public sealed class SequenceDefinition
```

## Constructors

```csharp
public SequenceDefinition(int sequenceId, ReadOnlySpan<SequenceStep> steps, bool oneShot = true, int ownerTag = 0)
```

## Properties

```csharp
public int SequenceId { get; }
public bool OneShot { get; }
public int OwnerTag { get; }
public ReadOnlySpan<SequenceStep> Steps { get; }
```

## Related types

[`SequenceStep`](/reference/smoke-world/sequencestep/)
