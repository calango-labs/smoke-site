---
title: "ReplayDifference"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationReplay.cs)

```csharp
public sealed record ReplayDifference : IEquatable<ReplayDifference>
```

## Constructors

```csharp
public ReplayDifference(ulong Frame, ulong Step, string Field, ReplayValue? Expected, ReplayValue? Observed)
```

## Properties

```csharp
public ulong Frame { get; init; }
public ulong Step { get; init; }
public string Field { get; init; }
public ReplayValue? Expected { get; init; }
public ReplayValue? Observed { get; init; }
```

## Operators

```csharp
public static bool operator !=(ReplayDifference? left, ReplayDifference? right)
public static bool operator ==(ReplayDifference? left, ReplayDifference? right)
```

## Related types

[`ReplayValue`](/reference/smoke-testing/replayvalue/)
