---
title: "VisualArtifactsMetadata"
description: "Relative artifact paths written inside the part output directory."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Relative artifact paths written inside the part output directory.

```csharp
public sealed record VisualArtifactsMetadata : IEquatable<VisualArtifactsMetadata>
```

## Constructors

### VisualArtifactsMetadata(string, string?, string?, string?)

```csharp
public VisualArtifactsMetadata(string Report, string? Actual, string? Diff, string? Reference)
```

Relative artifact paths written inside the part output directory.

## Properties

```csharp
public string Report { get; init; }
public string? Actual { get; init; }
public string? Diff { get; init; }
public string? Reference { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualArtifactsMetadata? left, VisualArtifactsMetadata? right)
public static bool operator ==(VisualArtifactsMetadata? left, VisualArtifactsMetadata? right)
```
