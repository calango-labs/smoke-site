---
title: "InteriorAcousticsTracker"
description: "Tracks enclosed vs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/InteriorAcoustics.cs)

Tracks enclosed vs. open acoustic environment transitions with doorway hysteresis and classifies small rooms versus large halls without heap allocations.

```csharp
public struct InteriorAcousticsTracker
```

## Fields

```csharp
public const float DefaultEnclosureSettleSeconds = 0.6
```

## Properties

```csharp
public readonly AcousticEnvironmentZone Zone { get; }
public readonly bool IsEnclosed { get; }
public readonly InteriorAcousticProbe LastProbe { get; }
```

## Methods

```csharp
public AcousticEnvironmentZone Update(float dtSeconds, IRaycastSource? physicsWorld, Vector3 probeOrigin, bool forceEnclosed = false, float ceilingProbeMeters = 8, float wallProbeMeters = 14)
public void Reset()
public static IndoorAcousticPropagation ComputeIndoorPropagation(in InteriorAcousticProbe probe, float baseRadiusMeters, float baseIntensity)
```

## Related types

[`AcousticEnvironmentZone`](/reference/smoke-perception/acousticenvironmentzone/), [`IndoorAcousticPropagation`](/reference/smoke-perception/indooracousticpropagation/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/), [`InteriorAcousticProbe`](/reference/smoke-physics/interioracousticprobe/)
