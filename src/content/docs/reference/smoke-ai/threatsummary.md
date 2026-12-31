---
title: "ThreatSummary"
description: "Accumulates proximity and pressure indicators for the caller's defense policy."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/AI/ThreatSummary.cs)

Accumulates proximity and pressure indicators for the caller's defense policy.

```csharp
public struct ThreatSummary
```

## Properties

```csharp
public readonly int Count { get; }
public readonly int PressingCount { get; }
public readonly bool HasHeavyThreat { get; }
public readonly int NearestIndex { get; }
```

## Methods

```csharp
public void Observe(int index, float distanceSquared, float scanRadiusSquared, float pressRadiusSquared, bool isHeavy)
```
