---
title: "RainOptions"
description: "Public class in Smoke.World."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/RainPresentation.cs)

```csharp
public sealed record RainOptions : IEquatable<RainOptions>
```

## Constructors

```csharp
public RainOptions(int DropCapacity = 3072, int SplashCapacity = 96, float Radius = 14)
```

## Properties

```csharp
public int DropCapacity { get; init; }
public int SplashCapacity { get; init; }
public float Radius { get; init; }
```

## Operators

```csharp
public static bool operator !=(RainOptions? left, RainOptions? right)
public static bool operator ==(RainOptions? left, RainOptions? right)
```
