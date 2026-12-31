---
title: "SimulationExpectationException"
description: "Thrown when a bounded wait condition expires, stalls without progress, or observes invalid progress."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationAdvanceResult.cs)

Thrown when a bounded wait condition expires, stalls without progress, or observes invalid progress.

```csharp
public sealed class SimulationExpectationException : Exception, ISerializable
```

## Constructors

```csharp
public SimulationExpectationException(string condition, string? lastObservedValue, double frameDeltaSeconds, ulong frameIndex, ulong simulationStep, int maxFrames, double? maxSimulatedSeconds, SimulationIssue issue, string message)
public SimulationExpectationException(string condition, string? lastObservedValue, double frameDeltaSeconds, ulong frameIndex, ulong simulationStep, int maxFrames, double? maxSimulatedSeconds, SimulationIssue issue, string message, SimulationWaitFailureKind failureKind)
```

## Properties

```csharp
public string Condition { get; }
public string? LastObservedValue { get; }
public double FrameDeltaSeconds { get; }
public ulong FrameIndex { get; }
public ulong SimulationStep { get; }
public int MaxFrames { get; }
public double? MaxSimulatedSeconds { get; }
public SimulationIssue Issue { get; }
public SimulationWaitFailureKind FailureKind { get; }
```

## Related types

[`SimulationIssue`](/reference/smoke-testing/simulationissue/), [`SimulationWaitFailureKind`](/reference/smoke-testing/simulationwaitfailurekind/)
