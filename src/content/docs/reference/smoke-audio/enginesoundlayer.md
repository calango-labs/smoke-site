---
title: "EngineSoundLayer"
description: "A looped clip recorded at a steady Rpm, on or off throttle."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](/source/src/Smoke.Audio/EngineSound.cs)

A looped clip recorded at a steady `Rpm`, on or off throttle.

```csharp
public readonly struct EngineSoundLayer : IEquatable<EngineSoundLayer>
```

## Constructors

### EngineSoundLayer(AudioClip, float, bool)

```csharp
public EngineSoundLayer(AudioClip Clip, float Rpm, bool OffThrottle = false)
```

A looped clip recorded at a steady `Rpm`, on or off throttle.

## Properties

```csharp
public AudioClip Clip { get; init; }
public float Rpm { get; init; }
public bool OffThrottle { get; init; }
```

## Operators

```csharp
public static bool operator !=(EngineSoundLayer left, EngineSoundLayer right)
public static bool operator ==(EngineSoundLayer left, EngineSoundLayer right)
```

## Related types

[`AudioClip`](/reference/smoke-audio/audioclip/)
