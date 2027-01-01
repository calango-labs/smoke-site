---
title: "VisualPathRules"
description: "Safe path-segment rules matching the interoperability contract v1 directory convention."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Safe path-segment rules matching the interoperability contract v1 directory convention.

```csharp
public static class VisualPathRules
```

## Methods

```csharp
public static string ValidateSegment(string segment, string paramName)
public static string SanitizeSegment(string value, string fallback = "unknown")
public static string GetPartDirectory(string runRoot, string scenario, string checkpoint)
public static string ToRelativePortablePath(string baseDirectory, string targetPath)
```
