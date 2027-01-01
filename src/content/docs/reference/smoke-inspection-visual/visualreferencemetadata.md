---
title: "VisualReferenceMetadata"
description: "Reference image metadata recorded in visual.json."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Reference image metadata recorded in `visual.json`.

```csharp
public sealed record VisualReferenceMetadata : IEquatable<VisualReferenceMetadata>
```

## Constructors

### VisualReferenceMetadata(string, string?, bool, int?, int?, string?)

```csharp
public VisualReferenceMetadata(string ProfileKey, string? RelativePath, bool Exists, int? Width, int? Height, string? Sha256)
```

Reference image metadata recorded in `visual.json`.

## Properties

```csharp
public string ProfileKey { get; init; }
public string? RelativePath { get; init; }
public bool Exists { get; init; }
public int? Width { get; init; }
public int? Height { get; init; }
public string? Sha256 { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualReferenceMetadata? left, VisualReferenceMetadata? right)
public static bool operator ==(VisualReferenceMetadata? left, VisualReferenceMetadata? right)
```
