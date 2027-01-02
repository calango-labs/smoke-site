---
title: "InspectionCounts"
description: "Summary counts for a scene inspection snapshot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Summary counts for a scene inspection snapshot. Attachments never increment entity counts.

```csharp
public readonly struct InspectionCounts : IEquatable<InspectionCounts>
```

## Constructors

### InspectionCounts(int, int, int, int, int, int, int)

```csharp
public InspectionCounts(int TotalEntities, int ReportedEntities, int VisibleEntities, int HiddenEntities, int NamedEntities, int UnnamedEntities, int TotalParts)
```

Summary counts for a scene inspection snapshot. Attachments never increment entity counts.

## Properties

```csharp
public int TotalEntities { get; init; }
public int ReportedEntities { get; init; }
public int VisibleEntities { get; init; }
public int HiddenEntities { get; init; }
public int NamedEntities { get; init; }
public int UnnamedEntities { get; init; }
public int TotalParts { get; init; }
```

## Operators

```csharp
public static bool operator !=(InspectionCounts left, InspectionCounts right)
public static bool operator ==(InspectionCounts left, InspectionCounts right)
```
