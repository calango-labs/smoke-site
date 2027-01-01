---
title: "AudioSubsystemInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record AudioSubsystemInspection : IEquatable<AudioSubsystemInspection>
```

## Constructors

```csharp
public AudioSubsystemInspection(bool Available, string? UnavailableReason, string? BackendName, int? SampleRate, int ActiveVoiceCount, Vector3? ListenerPosition, IReadOnlyList<AudioSourceInspection> Sources, AudioSignalMeasurement? HeadlessSignal = null)
```

## Properties

```csharp
public bool Available { get; init; }
public string? UnavailableReason { get; init; }
public string? BackendName { get; init; }
public int? SampleRate { get; init; }
public int ActiveVoiceCount { get; init; }
public Vector3? ListenerPosition { get; init; }
public IReadOnlyList<AudioSourceInspection> Sources { get; init; }
public AudioSignalMeasurement? HeadlessSignal { get; init; }
```

## Operators

```csharp
public static bool operator !=(AudioSubsystemInspection? left, AudioSubsystemInspection? right)
public static bool operator ==(AudioSubsystemInspection? left, AudioSubsystemInspection? right)
```

## Related types

[`AudioSignalMeasurement`](/reference/smoke-inspection/audiosignalmeasurement/), [`AudioSourceInspection`](/reference/smoke-inspection/audiosourceinspection/)
