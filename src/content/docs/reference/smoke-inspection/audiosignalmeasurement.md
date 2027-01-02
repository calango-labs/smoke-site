---
title: "AudioSignalMeasurement"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record AudioSignalMeasurement : IEquatable<AudioSignalMeasurement>
```

## Constructors

```csharp
public AudioSignalMeasurement(int SampledFrames, int SampleRate, float PeakAmplitude, float RmsAmplitude, bool HasNonSilentSignal)
```

## Properties

```csharp
public int SampledFrames { get; init; }
public int SampleRate { get; init; }
public float PeakAmplitude { get; init; }
public float RmsAmplitude { get; init; }
public bool HasNonSilentSignal { get; init; }
```

## Operators

```csharp
public static bool operator !=(AudioSignalMeasurement? left, AudioSignalMeasurement? right)
public static bool operator ==(AudioSignalMeasurement? left, AudioSignalMeasurement? right)
```
