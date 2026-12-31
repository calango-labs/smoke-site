---
title: "TopographicRadioAttenuation"
description: "Pure, zero-allocation evaluator computing analog radio attenuation caused by mountain ridges and valleys between a transmitter and receiver."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/TopographicRadioAttenuation.cs)

Pure, zero-allocation evaluator computing analog radio attenuation caused by mountain ridges and valleys between a transmitter and receiver.

```csharp
public static class TopographicRadioAttenuation
```

## Fields

```csharp
public const int DefaultSampleCount = 24
public const float DefaultAntennaHeightMeters = 2
public const float MaxReferenceRangeMeters = 4500
public const float FullObstructionMeters = 90
```

## Methods

```csharp
public static RadioSignalQuality Evaluate(Vector3 transmitter, Vector3 receiver, in WorldHeightmapDescriptor heightmap, ReadOnlySpan<ushort> heightSamples, int sampleCount = 24, float antennaHeightMeters = 2)
public static RadioSignalQuality Evaluate(Vector3 transmitter, Vector3 receiver, Func<float, float, float> sampleTerrainHeightMeters, int sampleCount = 24, float antennaHeightMeters = 2)
```

## Related types

[`RadioSignalQuality`](/reference/smoke-narrative/radiosignalquality/), [`WorldHeightmapDescriptor`](/reference/smoke-physics/worldheightmapdescriptor/)
