---
title: "HybridLocomotionResult"
description: "Diagnostic result from one HybridLocomotionController.Step evaluation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/HybridLocomotionController.cs)

Diagnostic result from one [`HybridLocomotionController.Step`](/reference/smoke-animation/hybridlocomotioncontroller/) evaluation.

```csharp
public readonly struct HybridLocomotionResult : IEquatable<HybridLocomotionResult>
```

## Constructors

### HybridLocomotionResult(LocomotionSelectorMode, bool, bool, int, float)

```csharp
public HybridLocomotionResult(LocomotionSelectorMode Mode, bool PerformedSearch, bool JumpedSegment, int CandidateIndex, float MatchCost)
```

Diagnostic result from one [`HybridLocomotionController.Step`](/reference/smoke-animation/hybridlocomotioncontroller/) evaluation.

## Properties

```csharp
public LocomotionSelectorMode Mode { get; init; }
public bool PerformedSearch { get; init; }
public bool JumpedSegment { get; init; }
public int CandidateIndex { get; init; }
public float MatchCost { get; init; }
```

## Operators

```csharp
public static bool operator !=(HybridLocomotionResult left, HybridLocomotionResult right)
public static bool operator ==(HybridLocomotionResult left, HybridLocomotionResult right)
```

## Related types

[`LocomotionSelectorMode`](/reference/smoke-animation/locomotionselectormode/)
