---
title: "ReplayValue"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationReplay.cs)

```csharp
public sealed record ReplayValue : IEquatable<ReplayValue>
```

## Constructors

```csharp
public ReplayValue(string? Exact = null, double? Number = null, double Tolerance = 0)
```

## Properties

```csharp
public string? Exact { get; init; }
public double? Number { get; init; }
public double Tolerance { get; init; }
```

## Operators

```csharp
public static bool operator !=(ReplayValue? left, ReplayValue? right)
public static bool operator ==(ReplayValue? left, ReplayValue? right)
```
