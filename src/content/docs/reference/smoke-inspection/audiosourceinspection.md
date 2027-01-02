---
title: "AudioSourceInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record AudioSourceInspection : IEquatable<AudioSourceInspection>
```

## Constructors

```csharp
public AudioSourceInspection(string Id, bool IsPlaying, Vector3? Position, float Volume, float Pitch, float Occlusion, float? MinDistance = null, float? MaxDistance = null)
```

## Properties

```csharp
public string Id { get; init; }
public bool IsPlaying { get; init; }
public Vector3? Position { get; init; }
public float Volume { get; init; }
public float Pitch { get; init; }
public float Occlusion { get; init; }
public float? MinDistance { get; init; }
public float? MaxDistance { get; init; }
```

## Operators

```csharp
public static bool operator !=(AudioSourceInspection? left, AudioSourceInspection? right)
public static bool operator ==(AudioSourceInspection? left, AudioSourceInspection? right)
```
