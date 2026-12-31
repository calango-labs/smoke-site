---
title: "PoseStageSample"
description: "Compact per-stage diagnostic record emitted by PoseStageRecorder."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseStageTrace.cs)

Compact per-stage diagnostic record emitted by [`PoseStageRecorder`](/reference/smoke-animation/posestagerecorder/).

```csharp
public readonly struct PoseStageSample : IEquatable<PoseStageSample>
```

## Constructors

### PoseStageSample(int, string, float, float, int, string?, string?)

```csharp
public PoseStageSample(int Frame, string StageName, float MaxPositionDeltaMm, float MaxAngleDeltaDeg, int WorstJointIndex, string? WorstJointName, string? Detail)
```

Compact per-stage diagnostic record emitted by [`PoseStageRecorder`](/reference/smoke-animation/posestagerecorder/).

## Properties

```csharp
public int Frame { get; init; }
public string StageName { get; init; }
public float MaxPositionDeltaMm { get; init; }
public float MaxAngleDeltaDeg { get; init; }
public int WorstJointIndex { get; init; }
public string? WorstJointName { get; init; }
public string? Detail { get; init; }
```

## Operators

```csharp
public static bool operator !=(PoseStageSample left, PoseStageSample right)
public static bool operator ==(PoseStageSample left, PoseStageSample right)
```
