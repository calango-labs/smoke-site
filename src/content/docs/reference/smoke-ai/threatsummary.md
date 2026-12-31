---
title: "ThreatSummary"
description: "Accumulates proximity and pressure indicators for the caller's defense policy."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/ThreatSummary.cs)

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
