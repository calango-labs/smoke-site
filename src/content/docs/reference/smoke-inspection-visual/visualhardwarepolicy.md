---
title: "VisualHardwarePolicy"
description: "Decides whether missing hardware capability produces an explicit skip or mandatory failure."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualHardwarePolicy.cs)

Decides whether missing hardware capability produces an explicit skip or mandatory failure.

```csharp
public static class VisualHardwarePolicy
```

## Fields

```csharp
public const string UnavailableCode = "VISUAL_HARDWARE_UNAVAILABLE"
```

## Methods

```csharp
public static (string Status, bool ShouldFail, string Code, string Message) EvaluateAvailability(bool available, bool required, string reason)
```
