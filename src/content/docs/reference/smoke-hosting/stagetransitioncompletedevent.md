---
title: "StageTransitionCompletedEvent"
description: "Event published exactly once on a committed stage transition."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/StageTransitionCoordinator.cs)

Event published exactly once on a committed stage transition.

```csharp
public readonly struct StageTransitionCompletedEvent : IEquatable<StageTransitionCompletedEvent>
```

## Constructors

### StageTransitionCompletedEvent(string?, string, string, uint)

```csharp
public StageTransitionCompletedEvent(string? FromStageId, string ToStageId, string EntryId, uint Sequence)
```

Event published exactly once on a committed stage transition.

## Properties

```csharp
public string? FromStageId { get; init; }
public string ToStageId { get; init; }
public string EntryId { get; init; }
public uint Sequence { get; init; }
```

## Operators

```csharp
public static bool operator !=(StageTransitionCompletedEvent left, StageTransitionCompletedEvent right)
public static bool operator ==(StageTransitionCompletedEvent left, StageTransitionCompletedEvent right)
```
