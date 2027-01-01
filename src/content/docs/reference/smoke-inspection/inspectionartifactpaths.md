---
title: "InspectionArtifactPaths"
description: "Safe artifact path helpers matching the interoperability v1 directory layout."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionArtifactPaths.cs)

Safe artifact path helpers matching the interoperability v1 directory layout.

```csharp
public static class InspectionArtifactPaths
```

## Fields

```csharp
public const string PartDirectoryName = "inspection"
public const string ReportFileName = "inspection.json"
```

## Methods

### IsSafePathSegment(string?)

```csharp
public static bool IsSafePathSegment(string? segment)
```

Returns true when `segment` is a single portable, safe path segment.

### GetReportPath(string, string, string)

```csharp
public static string GetReportPath(string runDirectory, string scenario, string checkpoint)
```

Builds `<run>/<scenario>/<checkpoint>/inspection/inspection.json`.
