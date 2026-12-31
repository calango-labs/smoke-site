---
title: "AnatomicalPoseDiagnostics"
description: "Per-pose anatomical excursion and capsule self-intersection diagnostics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/AnatomicalPoseInspector.cs)

Per-pose anatomical excursion and capsule self-intersection diagnostics.

```csharp
public readonly struct AnatomicalPoseDiagnostics : IEquatable<AnatomicalPoseDiagnostics>
```

## Constructors

### AnatomicalPoseDiagnostics(float, string?, float, string?, bool, string?)

```csharp
public AnatomicalPoseDiagnostics(float PeakJointExcessDegrees, string? WorstJoint, float PeakSelfIntersectionMm, string? WorstIntersectionPair, bool HasInversion, string? LocalInversionJoint = null)
```

Per-pose anatomical excursion and capsule self-intersection diagnostics.

## Properties

```csharp
public float PeakJointExcessDegrees { get; init; }
public string? WorstJoint { get; init; }
public float PeakSelfIntersectionMm { get; init; }
public string? WorstIntersectionPair { get; init; }
public bool HasInversion { get; init; }
public string? LocalInversionJoint { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnatomicalPoseDiagnostics left, AnatomicalPoseDiagnostics right)
public static bool operator ==(AnatomicalPoseDiagnostics left, AnatomicalPoseDiagnostics right)
```
