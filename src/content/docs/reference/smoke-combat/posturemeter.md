---
title: "PostureMeter"
description: "Configurable posture/interrupt meter with SimulationTime recovery delay, optional vulnerability window tracking, and directional reaction classification."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ImpactResolution.cs)

Configurable posture/interrupt meter with [`SimulationTime`](/reference/smoke-core/simulationtime/) recovery delay, optional vulnerability window tracking, and directional reaction classification.

```csharp
public struct PostureMeter
```

## Constructors

```csharp
public PostureMeter(float threshold, long recoveryDelayMicroseconds, float recoveryPerSecond)
public PostureMeter(float threshold, long recoveryDelayMicroseconds, float recoveryPerSecond, long vulnerabilityDurationMicroseconds)
```

## Properties

```csharp
public readonly float Threshold { get; }
public readonly float CurrentBuildup { get; }
public readonly float BuildupRatio { get; }
public readonly bool IsVulnerable { get; }
public readonly long VulnerabilityRemainingMicroseconds { get; }
```

## Methods

### Reset()

```csharp
public void Reset()
```

Clears accumulated buildup, impact history, and any active vulnerability window.

Signatures without a description:

```csharp
public ImpactReactionResponse ApplyImpact(float postureImpulse, Vector3 incomingDirection, Vector3 targetForward, SimulationTime now)
public void StepRecovery(long deltaMicroseconds, SimulationTime now)
public static ImpactDirectionQuadrant ClassifyQuadrant(Vector3 incomingDirection, Vector3 targetForward)
```

## Related types

[`ImpactDirectionQuadrant`](/reference/smoke-combat/impactdirectionquadrant/), [`ImpactReactionResponse`](/reference/smoke-combat/impactreactionresponse/), [`SimulationTime`](/reference/smoke-core/simulationtime/)
