---
title: "CloudWindSpeeds"
description: "Speed of each cloud noise octave in metres per second at a wind of length 1."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/CloudWindController.cs)

Speed of each cloud noise octave in metres per second at a wind of length 1.

```csharp
public readonly struct CloudWindSpeeds : IEquatable<CloudWindSpeeds>
```

## Constructors

### CloudWindSpeeds(float, float, float, float)

```csharp
public CloudWindSpeeds(float ExtraLarge, float Large, float Medium, float Small)
```

Speed of each cloud noise octave in metres per second at a wind of length 1.

## Properties

```csharp
public float ExtraLarge { get; init; }
public float Large { get; init; }
public float Medium { get; init; }
public float Small { get; init; }
public static CloudWindSpeeds Default { get; }
```

## Operators

```csharp
public static bool operator !=(CloudWindSpeeds left, CloudWindSpeeds right)
public static bool operator ==(CloudWindSpeeds left, CloudWindSpeeds right)
```
