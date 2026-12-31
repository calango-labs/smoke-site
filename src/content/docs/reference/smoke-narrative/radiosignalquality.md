---
title: "RadioSignalQuality"
description: "Result of terrain diffraction and line-of-sight evaluation for shortwave radio reception."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/TopographicRadioAttenuation.cs)

Result of terrain diffraction and line-of-sight evaluation for shortwave radio reception.

```csharp
public readonly struct RadioSignalQuality : IEquatable<RadioSignalQuality>
```

## Constructors

### RadioSignalQuality(float, float, float)

```csharp
public RadioSignalQuality(float Clarity01, float StaticNoise01, float PeakObstructionMeters)
```

Result of terrain diffraction and line-of-sight evaluation for shortwave radio reception.

## Properties

```csharp
public float Clarity01 { get; init; }
public float StaticNoise01 { get; init; }
public float PeakObstructionMeters { get; init; }
public bool IsReceivable { get; }
```

## Operators

```csharp
public static bool operator !=(RadioSignalQuality left, RadioSignalQuality right)
public static bool operator ==(RadioSignalQuality left, RadioSignalQuality right)
```
