---
title: "ShadowStateInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record ShadowStateInspection : IEquatable<ShadowStateInspection>
```

## Constructors

```csharp
public ShadowStateInspection(bool ShadowsEnabled, int CascadeCount, float ShadowDistance)
```

## Properties

```csharp
public bool ShadowsEnabled { get; init; }
public int CascadeCount { get; init; }
public float ShadowDistance { get; init; }
```

## Operators

```csharp
public static bool operator !=(ShadowStateInspection? left, ShadowStateInspection? right)
public static bool operator ==(ShadowStateInspection? left, ShadowStateInspection? right)
```
