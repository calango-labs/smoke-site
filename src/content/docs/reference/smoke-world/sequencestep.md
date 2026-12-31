---
title: "SequenceStep"
description: "Single ordered step in a sequence."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/WorldSequenceRunner.cs)

Single ordered step in a sequence.

```csharp
public readonly struct SequenceStep : IEquatable<SequenceStep>
```

## Constructors

### SequenceStep(SequenceStepKind, int, long)

```csharp
public SequenceStep(SequenceStepKind Kind, int PayloadId = 0, long DurationMicroseconds = 0)
```

Single ordered step in a sequence.

## Properties

```csharp
public SequenceStepKind Kind { get; init; }
public int PayloadId { get; init; }
public long DurationMicroseconds { get; init; }
```

## Operators

```csharp
public static bool operator !=(SequenceStep left, SequenceStep right)
public static bool operator ==(SequenceStep left, SequenceStep right)
```

## Related types

[`SequenceStepKind`](/reference/smoke-world/sequencestepkind/)
