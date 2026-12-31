---
title: "SimulationArtifactPath"
description: "Validates safe single-segment artifact identifiers and resolves deterministic report paths."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationArtifactPath.cs)

Validates safe single-segment artifact identifiers and resolves deterministic report paths.

```csharp
public static class SimulationArtifactPath
```

## Fields

```csharp
public const int MaxSegmentLength = 128
public const string SimulationPartName = "simulation"
public const string SimulationReportFileName = "simulation.json"
```

## Methods

### ValidateSegment(string, string)

```csharp
public static void ValidateSegment(string segment, string paramName)
```

Validates that `segment` is a single portable path segment without traversal or reserved characters.

### Resolve(string, string, string, string, string)

```csharp
public static string Resolve(string runDirectory, string scenario, string checkpoint, string part = "simulation", string fileName = "simulation.json")
```

Resolves `<runDirectory>/<scenario>/<checkpoint>/<part>/<fileName>` after validating each relative path segment.
