---
title: "SceneInspectionJsonWriter"
description: "Trimming- and Native AOT-safe UTF-8 JSON serializer for SceneInspectionSnapshot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SceneInspectionJsonWriter.cs)

Trimming- and Native AOT-safe UTF-8 JSON serializer for [`SceneInspectionSnapshot`](/reference/smoke-inspection/sceneinspectionsnapshot/).

```csharp
public static class SceneInspectionJsonWriter
```

## Methods

```csharp
public static byte[] ToUtf8Bytes(SceneInspectionSnapshot snapshot, bool indented = true)
public static string ToJson(SceneInspectionSnapshot snapshot, bool indented = true)
public static void WriteToFile(SceneInspectionSnapshot snapshot, string filePath, bool indented = true)
public static string WriteToRunDirectory(SceneInspectionSnapshot snapshot, string runDirectory, bool indented = true)
public static void WriteTo(Utf8JsonWriter writer, SceneInspectionSnapshot snapshot)
```

## Related types

[`SceneInspectionSnapshot`](/reference/smoke-inspection/sceneinspectionsnapshot/)
