---
title: "InspectionViewport"
description: "Observed viewport dimensions in pixels used to compute camera aspect ratio."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Observed viewport dimensions in pixels used to compute camera aspect ratio.

```csharp
public readonly struct InspectionViewport : IEquatable<InspectionViewport>
```

## Constructors

### InspectionViewport(int, int)

```csharp
public InspectionViewport(int Width, int Height)
```

Observed viewport dimensions in pixels used to compute camera aspect ratio.

## Properties

```csharp
public int Width { get; init; }
public int Height { get; init; }
public bool IsValid { get; }
public float? AspectRatio { get; }
```

## Operators

```csharp
public static bool operator !=(InspectionViewport left, InspectionViewport right)
public static bool operator ==(InspectionViewport left, InspectionViewport right)
```
