---
title: "VisualReferenceStore"
description: "Separates visual reference PNGs by configuration and requires explicit promotion."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Separates visual reference PNGs by configuration and requires explicit promotion.

```csharp
public static class VisualReferenceStore
```

## Methods

```csharp
public static string GetProfileKey(string backend, string preset, int width, int height)
public static string GetReferencePath(string referencesRoot, string scenario, string checkpoint, string profileKey)
public static string ComputeSha256Hex(ReadOnlySpan<byte> bytes)
public static void PromoteCandidate(string candidatePngPath, string approvedReferencePath, bool overwriteApproved = false)
```
