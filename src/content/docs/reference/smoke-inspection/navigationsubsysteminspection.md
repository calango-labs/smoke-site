---
title: "NavigationSubsystemInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record NavigationSubsystemInspection : IEquatable<NavigationSubsystemInspection>
```

## Constructors

```csharp
public NavigationSubsystemInspection(bool Available, string? UnavailableReason, IReadOnlyList<NavigationRouteInspection> Routes)
```

## Properties

```csharp
public bool Available { get; init; }
public string? UnavailableReason { get; init; }
public IReadOnlyList<NavigationRouteInspection> Routes { get; init; }
```

## Operators

```csharp
public static bool operator !=(NavigationSubsystemInspection? left, NavigationSubsystemInspection? right)
public static bool operator ==(NavigationSubsystemInspection? left, NavigationSubsystemInspection? right)
```

## Related types

[`NavigationRouteInspection`](/reference/smoke-inspection/navigationrouteinspection/)
