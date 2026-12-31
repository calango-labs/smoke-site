---
title: "MeleeContactTracker"
description: "Opt-in, fixed-capacity deduplication tracker for multi-step melee sweeps."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/MeleeSweep.cs)

Opt-in, fixed-capacity deduplication tracker for multi-step melee sweeps. Separates geometric contact detection from consumer damage application so a single swing does not inadvertently apply duplicate hits across consecutive simulation steps or adjacent volumes.

```csharp
public sealed class MeleeContactTracker
```

## Constructors

```csharp
public MeleeContactTracker(int capacity = 16)
```

## Properties

```csharp
public int Capacity { get; }
public int Count { get; }
```

## Methods

### Reset()

```csharp
public void Reset()
```

Resets all recorded contacts at the start or end of a swing.

### TryRegister(long, int, bool)

```csharp
public bool TryRegister(long targetId, int regionId = 0, bool deduplicatePerRegion = false)
```

Attempts to record a contact. When `deduplicatePerRegion` is `false`, each `targetId` is accepted at most once per swing; when `true`, each `(targetId, regionId)` pair is accepted at most once.

### FilterNewContacts(ReadOnlySpan&lt;SkeletalHitResult>, Span&lt;SkeletalHitResult>, bool)

```csharp
public int FilterNewContacts(ReadOnlySpan<SkeletalHitResult> candidates, Span<SkeletalHitResult> accepted, bool deduplicatePerRegion = false)
```

Filters swept skeletal hits into `accepted`, registering each newly contacted target (or target-region pair) and skipping already-contacted entries.

## Related types

[`SkeletalHitResult`](/reference/smoke-combat/skeletalhitresult/)
