---
title: "SimulationSeedsException"
description: "One or more seeds failed."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationSeeds.cs)

One or more seeds failed. The message names each recording.

```csharp
public sealed class SimulationSeedsException : Exception, ISerializable
```

## Properties

### Failures

```csharp
public IReadOnlyList<SeedFailure> Failures { get; }
```

The failures in the order of the seeds.

## Related types

[`SeedFailure`](/reference/smoke-testing/seedfailure/)
