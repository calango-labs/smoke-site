---
title: "UISubsystemInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record UISubsystemInspection : IEquatable<UISubsystemInspection>
```

## Constructors

```csharp
public UISubsystemInspection(bool Available, string? UnavailableReason, UIRect Viewport, float DpiScale, IReadOnlyList<UIElementInspection> Elements)
```

## Properties

```csharp
public bool Available { get; init; }
public string? UnavailableReason { get; init; }
public UIRect Viewport { get; init; }
public float DpiScale { get; init; }
public IReadOnlyList<UIElementInspection> Elements { get; init; }
```

## Operators

```csharp
public static bool operator !=(UISubsystemInspection? left, UISubsystemInspection? right)
public static bool operator ==(UISubsystemInspection? left, UISubsystemInspection? right)
```

## Related types

[`UIElementInspection`](/reference/smoke-inspection/uielementinspection/), [`UIRect`](/reference/smoke-ui/uirect/)
