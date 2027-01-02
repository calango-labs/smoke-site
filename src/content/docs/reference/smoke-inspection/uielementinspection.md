---
title: "UIElementInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record UIElementInspection : IEquatable<UIElementInspection>
```

## Constructors

```csharp
public UIElementInspection(string Id, string Kind, UIRect Bounds, UIRect? ClipBounds, bool Visible, bool IsScrollContainer, string? Text = null, float? MeasuredTextWidth = null, float? AvailableTextWidth = null, bool AllowsWrapping = false, bool HasEllipsis = false, bool IntentionalOverlap = false)
```

## Properties

```csharp
public string Id { get; init; }
public string Kind { get; init; }
public UIRect Bounds { get; init; }
public UIRect? ClipBounds { get; init; }
public bool Visible { get; init; }
public bool IsScrollContainer { get; init; }
public string? Text { get; init; }
public float? MeasuredTextWidth { get; init; }
public float? AvailableTextWidth { get; init; }
public bool AllowsWrapping { get; init; }
public bool HasEllipsis { get; init; }
public bool IntentionalOverlap { get; init; }
```

## Operators

```csharp
public static bool operator !=(UIElementInspection? left, UIElementInspection? right)
public static bool operator ==(UIElementInspection? left, UIElementInspection? right)
```

## Related types

[`UIRect`](/reference/smoke-ui/uirect/)
