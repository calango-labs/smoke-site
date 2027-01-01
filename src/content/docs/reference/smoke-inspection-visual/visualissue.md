---
title: "VisualIssue"
description: "Structured issue item following interoperability contract v1."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Structured issue item following interoperability contract v1.

```csharp
public sealed record VisualIssue : IEquatable<VisualIssue>
```

## Constructors

### VisualIssue(string, string, string, string?, IReadOnlyDictionary&lt;string, string>?)

```csharp
public VisualIssue(string Code, string Severity, string Message, string? EntityId = null, IReadOnlyDictionary<string, string>? Details = null)
```

Structured issue item following interoperability contract v1.

## Properties

```csharp
public string Code { get; init; }
public string Severity { get; init; }
public string Message { get; init; }
public string? EntityId { get; init; }
public IReadOnlyDictionary<string, string>? Details { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualIssue? left, VisualIssue? right)
public static bool operator ==(VisualIssue? left, VisualIssue? right)
```
